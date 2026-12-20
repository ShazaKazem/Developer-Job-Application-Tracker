import { renderHook, waitFor, act } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import useDebounce from '../hooks/useDebounce'
import useFetch from '../hooks/useFetch'

describe('useDebounce', () => {
  it('updates value after delay', async () => {
    const { result, rerender } = renderHook(
      ({ value }) => useDebounce(value, 100),
      { initialProps: { value: 'hello' } }
    )

    rerender({ value: 'world' })

    expect(result.current).toBe('hello')

    await waitFor(() => {
      expect(result.current).toBe('world')
    }, { timeout: 500 })
  })
})

describe('useFetch', () => {
  it('fetches data successfully', async () => {
    const fetcher = vi.fn().mockResolvedValue([{ id: 1, name: 'Test' }])

    const { result } = renderHook(() => useFetch(fetcher))

    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })

    expect(result.current.data).toEqual([{ id: 1, name: 'Test' }])
    expect(fetcher).toHaveBeenCalledTimes(1)
  })

  it('does not fetch when disabled', async () => {
    const fetcher = vi.fn()

    renderHook(() => useFetch(fetcher, [], { enabled: false }))

    await waitFor(() => {
      expect(fetcher).not.toHaveBeenCalled()
    })
  })

  it('refetches data when requested', async () => {
    const fetcher = vi.fn()
      .mockResolvedValueOnce('First')
      .mockResolvedValueOnce('Second')

    const { result } = renderHook(() => useFetch(fetcher))

    await waitFor(() => {
      expect(result.current.data).toBe('First')
    })

    act(() => {
      result.current.refetch()
    })

    await waitFor(() => {
      expect(result.current.data).toBe('Second')
    })

    expect(fetcher).toHaveBeenCalledTimes(2)
  })
})

describe('useFetch error handling', () => {
  it('does not retry on 404 errors', async () => {
    const error = { response: { status: 404 } }
    const fetcher = vi.fn().mockRejectedValue(error)

    const { result } = renderHook(() =>
      useFetch(fetcher, [], { retries: 2 })
    )

    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })

    expect(result.current.error).toBe(error)
    expect(fetcher).toHaveBeenCalledTimes(1)
  })

  it('retries after a 500 error and succeeds', async () => {
    const fetcher = vi.fn()
      .mockRejectedValueOnce({ response: { status: 500 } })
      .mockResolvedValueOnce('Success')

    const { result } = renderHook(() =>
      useFetch(fetcher, [], { retries: 1, retryDelay: 100 })
    )

    await waitFor(() => {
      expect(result.current.data).toBe('Success')
    })

    expect(fetcher).toHaveBeenCalledTimes(2)
  })
})

it('aborts previous request when dependencies change', async () => {
  const signals = []

  const fetcher = vi.fn((signal) => {
    signals.push(signal)
    return new Promise(() => {})
  })

  const { rerender, unmount } = renderHook(
    ({ id }) => useFetch(fetcher, [id]),
    { initialProps: { id: 1 } }
  )

  await waitFor(() => {
    expect(fetcher).toHaveBeenCalledTimes(1)
  })

  rerender({ id: 2 })

  await waitFor(() => {
    expect(fetcher).toHaveBeenCalledTimes(2)
  })

  expect(signals[0].aborted).toBe(true)

  unmount()
})
