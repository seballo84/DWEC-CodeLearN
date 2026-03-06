export interface LessonInterface {
    id: number;
    courseId: number;
    title: string;
    duration: string;
    content: string;
    type: 'video' | 'text'
    videoUrl: string;
}
