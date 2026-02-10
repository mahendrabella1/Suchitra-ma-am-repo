import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, Award, Target, Heart } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { aboutContent } from '../data/mock';

export const About = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#FFF8E7] via-white to-[#FFF8E7]">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge className="bg-[#D4AF37]/10 text-[#B8860B] border-[#D4AF37]/20">
                About Sudha
              </Badge>
              
              <h1 className="text-5xl font-bold text-gray-900 leading-tight">
                {aboutContent.tagline}
              </h1>
              
              <div className="flex items-center space-x-8 py-6">
                <div>
                  <div className="text-4xl font-bold text-[#B8860B]">{aboutContent.experience}</div>
                  <div className="text-gray-600">Experience</div>
                </div>
                <div className="w-px h-12 bg-gray-300"></div>
                <div>
                  <div className="text-4xl font-bold text-[#B8860B]">{aboutContent.clientsHelped}</div>
                  <div className="text-gray-600">Leaders Transformed</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://customer-assets.emergentagent.com/job_9bfd9fcf-7b19-4298-8f7f-0d8f04ff61fd/artifacts/5nhprb5y_6.png"
                  alt="Sudha Suchitra Reddy"
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bio Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">My Story</h2>
          <div className="space-y-6">
            {aboutContent.bio.map((paragraph, index) => (
              <p key={index} className="text-lg text-gray-700 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-12 p-8 bg-[#FFF8E7] rounded-2xl border-2 border-[#D4AF37]/20">
            <p className="text-xl text-gray-800 font-medium italic leading-relaxed">
              "{aboutContent.philosophy}"
            </p>
          </div>
        </div>
      </section>

      {/* Credentials Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-[#FFF8E7]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <Badge className="bg-[#D4AF37]/10 text-[#B8860B] border-[#D4AF37]/20 mb-4">
              Expertise & Credentials
            </Badge>
            <h2 className="text-3xl font-bold text-gray-900">Trained to Transform Leaders</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {aboutContent.credentials.map((credential, index) => (
              <Card key={index} className="border-2 border-gray-100 hover:border-[#D4AF37] hover:shadow-lg transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-gradient-to-br from-[#D4AF37] to-[#B8860B] rounded-lg flex items-center justify-center flex-shrink-0">
                      <Award className="w-5 h-5 text-white" />
                    </div>
                    <p className="text-gray-700 font-medium leading-relaxed">{credential}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Approach Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              {aboutContent.approach.title}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {aboutContent.approach.description}
            </p>
          </div>

          <div className="space-y-6">
            {aboutContent.approach.steps.map((step) => (
              <Card key={step.number} className="border-2 border-gray-100 hover:border-[#D4AF37] hover:shadow-xl transition-all duration-300 group">
                <CardContent className="p-8">
                  <div className="flex items-start space-x-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-[#D4AF37] to-[#B8860B] rounded-xl flex items-center justify-center flex-shrink-0 text-2xl font-bold text-white group-hover:scale-110 transition-transform duration-300">
                      {step.number}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-gray-900 mb-3">{step.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-[#FFF8E7]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">What Drives My Work</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-2 border-gray-100 hover:border-[#D4AF37] hover:shadow-xl transition-all duration-300 text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-gradient-to-br from-[#D4AF37] to-[#B8860B] rounded-full flex items-center justify-center mx-auto mb-6">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Results-Driven</h3>
                <p className="text-gray-600 leading-relaxed">
                  Every coaching session is designed for measurable, sustainable impact—not just feel-good conversations.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-gray-100 hover:border-[#D4AF37] hover:shadow-xl transition-all duration-300 text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-gradient-to-br from-[#D4AF37] to-[#B8860B] rounded-full flex items-center justify-center mx-auto mb-6">
                  <Heart className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Deeply Empathetic</h3>
                <p className="text-gray-600 leading-relaxed">
                  I understand the weight of leadership pressure because I've coached hundreds through it.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-gray-100 hover:border-[#D4AF37] hover:shadow-xl transition-all duration-300 text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-gradient-to-br from-[#D4AF37] to-[#B8860B] rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Science-Backed</h3>
                <p className="text-gray-600 leading-relaxed">
                  My methods are rooted in neuroscience, emotional intelligence, and proven performance psychology.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#D4AF37] to-[#B8860B] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-4xl font-bold text-white mb-6">
            Let's Work Together
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Ready to transform stress into sustainable peak performance? Book your discovery call today.
          </p>
          <Link to="/contact">
            <Button 
              size="lg" 
              className="bg-white text-[#B8860B] hover:bg-gray-100 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 text-lg px-10 py-6"
            >
              Book Your Discovery Call
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};
