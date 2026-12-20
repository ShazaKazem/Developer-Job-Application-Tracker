
import { describe, it, expect, vi, beforeEach } from 'vitest'

const { mockApi } = vi.hoisted(() => ({
  mockApi: {
    get: vi.fn(),
    post: vi.fn(),
    delete: vi.fn(),
  },
}))

vi.mock('../services/api.js', () => ({
  default: mockApi,
}))

import savedJobService from '../services/savedJobService.js'

beforeEach(() => {
  vi.clearAllMocks()
})

describe('Saved Job Service Tests', () => {
  it('gets saved jobs for a user', async () => {
    const jobs = [{ id: 1, userId: 5, jobId: '10' }]
    mockApi.get.mockResolvedValue({ data: jobs })

    const result = await savedJobService.getUserSavedJobs(5)

    expect(result).toEqual(jobs)
    expect(mockApi.get).toHaveBeenCalledWith('/savedJobs', {
      params: { userId: 5 },
    })
  })

  it('saves a new job', async () => {
    mockApi.get.mockResolvedValue({ data: [] })
    mockApi.post.mockResolvedValue({
      data: { id: 1, userId: 5, jobId: '10' },
    })

    const result = await savedJobService.saveJob(5, 10)

    expect(result.id).toBe(1)
    expect(mockApi.post).toHaveBeenCalledWith(
      '/savedJobs',
      expect.objectContaining({
        userId: 5,
        jobId: '10',
      })
    )
  })

  it('does not save duplicate jobs', async () => {
    const existingJob = { id: 7, userId: 5, jobId: '10' }
    mockApi.get.mockResolvedValue({ data: [existingJob] })

    const result = await savedJobService.saveJob(5, 10)

    expect(result).toEqual(existingJob)
    expect(mockApi.post).not.toHaveBeenCalled()
  })

  it('removes a saved job', async () => {
    mockApi.delete.mockResolvedValue({ data: {} })

    await savedJobService.removeSavedJob(7)

    expect(mockApi.delete).toHaveBeenCalledWith('/savedJobs/7')
  })
})

