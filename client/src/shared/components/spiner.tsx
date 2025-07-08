import { Globe } from "lucide-react";

const Spiner = ({ message }: { message: string }) => {
  return (
    <div className="mx-auto max-w-7xl p-6">
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <Globe className="w-12 h-12 mx-auto mb-4 animate-spin text-purple-500" />
          <p className="text-lg font-medium text-gray-600">{message}</p>
        </div>
      </div>
    </div>
  );
};

export default Spiner;
