import { comments } from '../../data'
import type { Comment } from '../../models'
import type { CommentService } from '../types'

export const commentService: CommentService = {
  async getComments(): Promise<Comment[]> {
    return comments
      .slice()
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  },

  async getCommentsByDeviceId(deviceId: number): Promise<Comment[]> {
    return comments
      .filter((comment) => comment.deviceId === deviceId)
      .slice()
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  },

  async deleteComment(id: number): Promise<boolean> {
    const index = comments.findIndex((comment) => comment.id === id)

    if (index === -1) {
      return false
    }

    comments.splice(index, 1)
    return true
  },
}