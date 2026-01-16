export class CreatePostDto {
    userId: number
    title: string
    content: string

}

export class ReplyPostDto {
  userId: number
    parentId: number
    content: string
    
}
