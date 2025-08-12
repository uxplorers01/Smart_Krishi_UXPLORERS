import { Play } from "lucide-react";

export default function DownloadSection() {
  return (
    <section className="bg-gradient-to-r from-red-500 to-red-600 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="text-white mb-8 md:mb-0">
            <h2 className="text-3xl font-bold mb-2">Ready to get started?</h2>
            <p className="text-red-100">Download our app and transform your farming experience today.</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-full p-4">
              <Play className="w-8 h-8 text-white" />
            </div>
            <button className="bg-white text-red-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors">
              Download App
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};