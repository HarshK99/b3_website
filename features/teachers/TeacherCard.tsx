import Image from 'next/image';
import { Teacher } from './teachersData';
import { Stack } from '@/components/ui/stack';

interface TeacherCardProps {
  teacher: Teacher;
}

export const TeacherCard = ({ teacher }: TeacherCardProps) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative h-64">
        <Image
          src={teacher.photo}
          alt={teacher.name}
          fill
          className="object-cover"
        />
      </div>
      <div className="p-6">
        <Stack spacing="md">
          <div>
            <h3 className="text-xl font-semibold text-gray-900">{teacher.name}</h3>
            <p className="text-sm text-gray-600">{teacher.experience} experience</p>
          </div>

          <div>
            <h4 className="font-medium text-gray-900 mb-2">Subjects</h4>
            <div className="flex flex-wrap gap-2">
              {teacher.subjects.map((subject, index) => (
                <span
                  key={index}
                  className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full"
                >
                  {subject}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-medium text-gray-900 mb-2">Qualifications</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              {teacher.qualifications.map((qual, index) => (
                <li key={index} className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-2"></span>
                  {qual}
                </li>
              ))}
            </ul>
          </div>
        </Stack>
      </div>
    </div>
  );
};