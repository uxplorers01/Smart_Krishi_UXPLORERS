import {  ArrowRight } from 'lucide-react';
import personImg from "../assets/Mask-group.png"
export default function HeroSection() {
  return (
    <section className="bg-gradient-to-br from-pink-50 via-orange-50 to-yellow-50 p-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center">
          <div className="lg:w-1/2 lg:pr-8">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Empowering Farmers with AI, Language & Smart Agriculture
            </h1>
            <p className="text-lg text-gray-600 mb-8 max-w-md">
              AgriLearnAI is an AI-powered, multilingual mobile assistant that delivers real-time farming insights, crop recommendations, and a sustainable agri-waste marketplace - right in your pocket.
            </p>
            <button className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-lg font-medium transition-colors inline-flex items-center space-x-2">
              <span>LEARN MORE</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          
          <div className="lg:w-1/2 mt-10 lg:mt-0 relative">
            <div className="bg-gradient-to-br from-green-400 to-green-600 rounded-3xl p-8 relative overflow-hidden">
              
              
              
              {/* Farmer illustration */}
              <div className="flex items-center justify-center">
                <div className="text-center">
                  <img src={personImg} alt='image' />
              </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute bottom-0 right-0 w-24 h-24 bg-red-500 rounded-tl-full opacity-50"></div>
              <div className="absolute top-1/2 left-4 w-8 h-8 bg-white rounded-full opacity-30"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};