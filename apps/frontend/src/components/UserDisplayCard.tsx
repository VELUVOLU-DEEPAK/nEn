import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { User, Mail, Calendar } from "lucide-react";

export interface UserData {
  id: string;
  email: string;
  name?: string;
  createdAt: string;
  updatedAt: string;
}

interface UserDisplayCardProps {
  user: UserData | null;
}

const UserDisplayCard: React.FC<UserDisplayCardProps> = ({ user }) => {
  if (!user) {
    return null;
  }

  return (
    <Card className="border-teal-100 shadow-md">
      <CardHeader className="border-b bg-teal-50/30">
        <CardTitle className="flex items-center gap-3 text-teal-700">
          <div className="h-12 w-12 rounded-full bg-teal-500 flex items-center justify-center">
            <User className="h-6 w-6 text-white" />
          </div>
          <span>User Information</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-6 space-y-4">
        {user.name && (
          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
            <User className="h-5 w-5 text-gray-600" />
            <div>
              <p className="text-sm text-gray-500">Name</p>
              <p className="font-medium text-gray-800">{user.name}</p>
            </div>
          </div>
        )}

        <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
          <Mail className="h-5 w-5 text-gray-600" />
          <div>
            <p className="text-sm text-gray-500">Email</p>
            <p className="font-medium text-gray-800">{user.email}</p>
          </div>
        </div>

        <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
          <Calendar className="h-5 w-5 text-gray-600" />
          <div>
            <p className="text-sm text-gray-500">Member Since</p>
            <p className="font-medium text-gray-800">
              {user.createdAt
                ? new Date(user.createdAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric"
                  })
                : "N/A"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
          <Calendar className="h-5 w-5 text-gray-600" />
          <div>
            <p className="text-sm text-gray-500">Last Updated</p>
            <p className="font-medium text-gray-800">
              {user.updatedAt
                ? new Date(user.updatedAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric"
                  })
                : "N/A"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
          <User className="h-5 w-5 text-gray-600" />
          <div>
            <p className="text-sm text-gray-500">User ID</p>
            <p className="font-mono text-sm text-gray-600 truncate">
              {user.id}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default UserDisplayCard;
