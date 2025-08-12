import {  Mic, Users, Eye, ArrowRight, Shield } from 'lucide-react';
import plantImage from '../assets/plant.png'
import voiceImage from '../assets/voice.png'


export default function FeaturesSection (){
    const features = [
      {
        icon: <Shield className="w-6 h-6 text-red-500" />,
        title: "Crop Recommendation",
        description: "Our Crop Recommendation tool takes the guesswork out of farming. Simply select your Geo Type and Season, and our smart algorithm will instantly provide a list of the most suitable crops for your specific conditions. The feature helps you maximize your yield and productivity with a successful harvest.",
        bgColor: "bg-white",
        buttonColor: "bg-red-500",
        author: "Prabhat Gupta",
        authorImage: 'none',
        type: "crop",
        imgPlaceholder: plantImage
      },
      {
        icon: <Mic className="w-6 h-6 text-purple-500" />,
        title: "Multilingual Voice Assistant",
        description: "Our Voice Assistant is designed to break down language barriers. Using the latest in AI & NLP, it understands your native language enabling you to easily ask questions and get information. This feature makes our app accessible and useful for every farmer, regardless of their reading or writing skills.",
        bgColor: "bg-white",
        buttonColor: "bg-purple-500",
        type: "voice",
        imgPlaceholder: voiceImage
      },
      {
        icon: <Users className="w-6 h-6 text-blue-500" />,
        title: "Agri-Waste Exchange Marketplace",
        description: "Our Agri-Waste Marketplace empowers farmers to turn agricultural waste into valuable resources by connecting them with others who can use it. Whether it's crop residue, organic matter, or by-products, we enable farmers to find new income opportunities for rural communities.",
        bgColor: "bg-white",
        buttonColor: "bg-blue-500",
        type: "marketplace",
        imgPlaceholder: "img-3"
      },
      {
        icon: <Eye className="w-6 h-6 text-white" />,
        title: "Disease Identification",
        description: "Just snap a photo of your plant's leaf and get instant diagnosis powered by advanced AI. Identify diseases, deficiencies, and pest damage with pinpoint accuracy of 99% helping farmers take early action to save your plants back to life.",
        bgColor: "bg-gradient-to-r from-red-500 to-red-600",
        buttonColor: "bg-white",
        buttonTextColor: "text-red-600",
        type: "disease",
        isWhiteText: true,
        imgPlaceholder: "img-4"
      }
    ];
  
    return (
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <div key={index} className={`${feature.bgColor} rounded-2xl p-8 relative overflow-hidden min-h-[400px] shadow-lg`}>
                
                {/* Header with Icon */}
                <div className="flex items-start mb-6">
                  <div className="p-3 bg-white rounded-xl shadow-sm mr-4">
                    {feature.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className={`text-2xl font-bold mb-4 ${feature.isWhiteText ? 'text-white' : 'text-gray-900'}`}>
                      {feature.title}
                    </h3>
                  </div>
                </div>
                
                {/* Description */}
                <p className={`mb-8 leading-relaxed text-sm ${feature.isWhiteText ? 'text-white opacity-90' : 'text-gray-600'}`}>
                  {feature.description}
                </p>
  
                {/* Feature-specific visual elements */}
                {feature.type === 'crop' && (
                  <div className="absolute top-6 right-6">
                    <div className="bg-green-100 rounded-full w-32 h-32 flex items-center justify-center relative overflow-hidden">
                      <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center">
                        <div className="bg-white rounded-full p-2">
                          <div className="text-xl">{feature.authorImage}</div>
                        </div>
                      </div>
                      {/* Decorative elements around the circle */}
                      <div className="absolute top-2 right-8 w-3 h-3 bg-green-500 rounded-full"></div>
                      <div className="absolute bottom-4 left-2 w-2 h-2 bg-yellow-400 rounded-full"></div>
                      <div className="absolute top-8 left-4 w-1 h-1 bg-green-400 rounded-full"></div>
                    </div>
                    <div className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-medium mt-2 text-center">
                      {feature.author}
                    </div>
                  </div>
                )}
  
                {feature.type === 'voice' && (
                  <div className="absolute top-6 right-6">
                    <div className="relative">
                      {/* Main microphone design */}
                      <div className="w-32 h-32 bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 rounded-2xl flex items-center justify-center relative overflow-hidden">
                        <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-full p-4">
                          <Mic className="w-8 h-8 text-white" />
                        </div>
                        {/* Decorative elements */}
                        <div className="absolute top-3 left-3 w-6 h-6 bg-yellow-400 rounded transform rotate-45"></div>
                        <div className="absolute bottom-4 right-4 w-8 h-8 bg-pink-400 rounded-full opacity-60"></div>
                        <div className="absolute top-8 right-2 w-4 h-4 bg-blue-300 rounded opacity-70"></div>
                      </div>
                    </div>
                  </div>
                )}
  
                {feature.type === 'marketplace' && (
                  <div className="absolute top-6 right-6">
                    <div className="bg-blue-50 rounded-xl p-4 w-48 shadow-lg">
                      <div className="text-xs font-bold text-blue-900 mb-3">Agri-Waste Exchange Marketplace</div>
                      <div className="space-y-3">
                        <div className="flex items-center space-x-2">
                          <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                            <div className="w-2 h-2 bg-white rounded-full"></div>
                          </div>
                          <div className="flex-1 text-xs text-gray-700">Rajesh Kumar</div>
                          <div className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">Online</div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                            <div className="w-2 h-2 bg-white rounded-full"></div>
                          </div>
                          <div className="flex-1 text-xs text-gray-700">Priya Sharma</div>
                          <div className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">Active</div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="w-6 h-6 bg-gray-400 rounded-full flex items-center justify-center">
                            <div className="w-2 h-2 bg-white rounded-full"></div>
                          </div>
                          <div className="flex-1 text-xs text-gray-700">Amit Singh</div>
                          <div className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs">Away</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
  
                {feature.type === 'disease' && (
                  <div className="absolute top-6 right-6">
                    <div className="relative w-40 h-32 bg-gradient-to-b from-green-300 to-green-600 rounded-lg overflow-hidden">
                      {/* Sky background */}
                      <div className="absolute top-0 left-0 w-full h-8 bg-gradient-to-b from-blue-200 to-green-300"></div>
                      
                      {/* Ground with plant */}
                      <div className="absolute bottom-0 left-0 w-full h-20 bg-gradient-to-t from-amber-900 via-amber-800 to-green-600"></div>
                      
                      {/* Plant sprout */}
                      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
                        <div className="text-3xl">🌱</div>
                      </div>
                      
                      {/* Root system underground */}
                      <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2">
                        <div className="w-16 h-6 opacity-60">
                          <div className="w-full h-px bg-amber-600 relative">
                            <div className="absolute left-2 -top-1 w-px h-2 bg-amber-600"></div>
                            <div className="absolute right-3 -top-1 w-px h-2 bg-amber-600"></div>
                            <div className="absolute left-1/2 -top-1 w-px h-3 bg-amber-600"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
  
                {/* Action Button */}
                <button className={`${feature.buttonColor} hover:opacity-90 ${feature.buttonTextColor || 'text-white'} px-6 py-2 rounded-lg font-medium transition-all duration-300 inline-flex items-center space-x-2 shadow-sm`}>
                  <span>{feature.type === 'crop' ? 'Learn More' : feature.type === 'voice' ? 'Voice Assistant' : feature.type === 'marketplace' ? 'Check Now' : 'Learn More'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  };