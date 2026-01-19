import { Course } from './coursesData';
import { Button } from '@/components/ui/button';
import { Stack } from '@/components/ui/stack';

interface CourseCardProps {
  course: Course;
}

export const CourseCard = ({ course }: CourseCardProps) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <Stack spacing="md">
        <div>
          <h3 className="text-xl font-semibold text-gray-900">{course.title}</h3>
          <p className="text-gray-600 mt-2">{course.description}</p>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="font-medium text-gray-900">Duration:</span>
            <span className="text-gray-600 ml-1">{course.duration}</span>
          </div>
          <div>
            <span className="font-medium text-gray-900">Level:</span>
            <span className="text-gray-600 ml-1">{course.level}</span>
          </div>
        </div>

        <div className="text-2xl font-bold text-blue-600">{course.price}</div>

        <ul className="space-y-1">
          {course.features.map((feature, index) => (
            <li key={index} className="flex items-center text-sm text-gray-600">
              <span className="w-2 h-2 bg-blue-600 rounded-full mr-2"></span>
              {feature}
            </li>
          ))}
        </ul>

        <Button className="w-full">Enroll Now</Button>
      </Stack>
    </div>
  );
};