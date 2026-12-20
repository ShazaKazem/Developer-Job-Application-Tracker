
import { describe, it, expect, vi, beforeEach } from 'vitest'

const { mockApi } = vi.hoisted(() => ({
  mockApi: {
    get: vi.fn(),
    post: vi.fn(),
    patch: vi.fn(),
    delete: vi.fn(),
  },
}))

vi.mock('../services/api', () => ({
  default: mockApi,
}))

import {
  registerUser,
  loginUser,
  updateUser,
  changeUserPassword,
  deleteUser,
} from '../services/authService'

beforeEach(() => {
  vi.clearAllMocks()
})

describe('Auth Service Tests', () => {
  it('logs in successfully', async () => {
    mockApi.get.mockResolvedValue({
      data: [{ id: 1, email: 'test@gmail.com', password: '123456' }],
    })

    const user = await loginUser({
      email: ' TEST@GMAIL.COM ',
      password: '123456',
    })

    expect(user.id).toBe(1)
    expect(mockApi.get).toHaveBeenCalledWith(
      '/users?email=test%40gmail.com'
    )
  })

  it('rejects invalid login credentials', async () => {
    mockApi.get.mockResolvedValue({ data: [] })

    await expect(
      loginUser({ email: 'wrong@gmail.com', password: '123' })
    ).rejects.toThrow('Invalid email or password.')
  })

  it('registers a new user', async () => {
    mockApi.get.mockResolvedValue({ data: [] })
    mockApi.post.mockResolvedValue({
      data: { id: 2, name: 'Ahmed', email: 'ahmed@gmail.com' },
    })

    const user = await registerUser({
      name: ' Ahmed ',
      email: ' AHMED@GMAIL.COM ',
      career: 'Developer',
      password: '123456',
    })

    expect(user.id).toBe(2)
    expect(mockApi.post).toHaveBeenCalledWith(
      '/users',
      expect.objectContaining({
        name: 'Ahmed',
        email: 'ahmed@gmail.com',
        role: 'user',
      })
    )
  })

  it('rejects duplicate email registration', async () => {
    mockApi.get.mockResolvedValue({
      data: [{ id: 1, email: 'ahmed@gmail.com' }],
    })

    await expect(
      registerUser({
        name: 'Ahmed',
        email: 'ahmed@gmail.com',
        career: 'Developer',
        password: '123456',
      })
    ).rejects.toThrow('An account with this email already exists.')

    expect(mockApi.post).not.toHaveBeenCalled()
  })

  it('updates user information', async () => {
    mockApi.patch.mockResolvedValue({
      data: { id: 1, name: 'New Name' },
    })

    const result = await updateUser(1, { name: 'New Name' })

    expect(result.name).toBe('New Name')
    expect(mockApi.patch).toHaveBeenCalledWith(
      '/users/1',
      { name: 'New Name' }
    )
  })

  it('changes password when current password is correct', async () => {
    mockApi.get.mockResolvedValue({
      data: { password: 'old123' },
    })
    mockApi.patch.mockResolvedValue({ data: {} })

    await changeUserPassword(1, 'old123', 'new123')

    expect(mockApi.patch).toHaveBeenCalledWith(
      '/users/1',
      { password: 'new123' }
    )
  })

  it('rejects incorrect current password', async () => {
    mockApi.get.mockResolvedValue({
      data: { password: 'old123' },
    })

    await expect(
      changeUserPassword(1, 'wrong', 'new123')
    ).rejects.toThrow('Current password is incorrect.')

    expect(mockApi.patch).not.toHaveBeenCalled()
  })

  it('deletes a user', async () => {
    mockApi.delete.mockResolvedValue({ data: {} })

    await deleteUser(1)

    expect(mockApi.delete).toHaveBeenCalledWith('/users/1')
  })
})
