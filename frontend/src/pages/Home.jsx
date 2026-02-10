import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Star, Target, TrendingUp, Sparkles, Users, Mountain, Briefcase, Heart, Crown, MessageSquare, Repeat } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '../components/ui/avatar';
import { Badge } from '../components/ui/badge';
import { heroContent, services, testimonials, stats, quickWins, blogPosts, additionalServices } from '../data/mock';

const iconMap = {
  Target: Target,
  TrendingUp: TrendingUp,
  Sparkles: Sparkles,
  Users: Users,
  Mountain: Mountain,
  Briefcase: Briefcase,
  Heart: Heart,
  Crown: Crown,
  MessageSquare: MessageSquare,
  Repeat: Repeat
};

export const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-br from-[#FFF8E7] via-white to-[#FFF8E7]">
        {/* Decorative Elements */}
        <div className="absolute top-20 right-10 w-72 h-72 bg-[#D4AF37]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-[#B8860B]/5 rounded-full blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <Badge className="bg-[#D4AF37]/10 text-[#B8860B] border-[#D4AF37]/20 hover:bg-[#D4AF37]/20 transition-colors duration-300">
                {heroContent.tagline}
              </Badge>
              
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                {heroContent.headline}
              </h1>
              
              <p className="text-xl text-gray-600 leading-relaxed">
                {heroContent.subheadline}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact">
                  <Button 
                    size="lg" 
                    className="bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-white hover:from-[#B8860B] hover:to-[#9A7509] shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 text-lg px-8 py-6"
                  >
                    {heroContent.cta}
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <Link to="/services">
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="border-2 border-[#B8860B] text-[#B8860B] hover:bg-[#FFF8E7] transition-all duration-300 text-lg px-8 py-6"
                  >
                    {heroContent.secondaryCta}
                  </Button>
                </Link>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-3xl font-bold text-[#B8860B]">{stat.number}</div>
                    <div className="text-sm text-gray-600 mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://customer-assets.emergentagent.com/job_9bfd9fcf-7b19-4298-8f7f-0d8f04ff61fd/artifacts/guvlg9k3_5.png"
                  alt="Sudha Suchitra Reddy - Executive Coach"
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
              
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-6 backdrop-blur-sm">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#D4AF37] to-[#B8860B] rounded-full flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">20+ Years</div>
                    <div className="text-sm text-gray-600">Experience</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Wins Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              What You'll Achieve in 30 Days
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Experience immediate impact with proven tools and strategies
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickWins.map((win, index) => {
              const IconComponent = iconMap[win.icon] || CheckCircle2;
              return (
                <Card key={index} className="border-2 border-gray-100 hover:border-[#D4AF37] hover:shadow-lg transition-all duration-300 group">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#D4AF37]/10 to-[#B8860B]/10 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                      <IconComponent className="w-6 h-6 text-[#B8860B]" />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">{win.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{win.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-[#FFF8E7]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="bg-[#D4AF37]/10 text-[#B8860B] border-[#D4AF37]/20 mb-4">
              Core Services
            </Badge>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              The High-Impact Leadership System™
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Proven coaching programs designed to transform stress-driven performance decline into sustainable peak performance
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {services.map((service, index) => {
              const IconComponent = iconMap[service.icon] || Target;
              return (
                <Card 
                  key={service.id} 
                  className="border-2 border-gray-100 hover:border-[#D4AF37] hover:shadow-2xl transition-all duration-300 group overflow-hidden"
                >
                  <CardContent className="p-6">
                    <div className="w-14 h-14 bg-gradient-to-br from-[#D4AF37] to-[#B8860B] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                      <IconComponent className="w-7 h-7 text-white" />
                    </div>
                    
                    <h3 className="text-lg font-bold text-gray-900 mb-3 line-clamp-2">{service.title}</h3>
                    <p className="text-gray-600 mb-4 leading-relaxed text-sm line-clamp-3">{service.shortDescription}</p>
                    
                    <Link to={`/services/${service.slug}`}>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        className="text-[#B8860B] hover:text-[#9A7509] hover:bg-[#FFF8E7] group-hover:translate-x-2 transition-all duration-300 p-0 h-auto"
                      >
                        Learn More
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Additional Services */}
          <div className="grid md:grid-cols-3 gap-6">
            {additionalServices.map((service, index) => {
              const IconComponent = iconMap[service.icon] || Briefcase;
              return (
                <div key={index} className="bg-white rounded-xl p-6 border border-gray-200 hover:border-[#D4AF37] hover:shadow-lg transition-all duration-300">
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-[#FFF8E7] rounded-lg flex items-center justify-center flex-shrink-0">
                      <IconComponent className="w-5 h-5 text-[#B8860B]" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">{service.title}</h4>
                      <p className="text-sm text-gray-600 leading-relaxed">{service.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="bg-[#D4AF37]/10 text-[#B8860B] border-[#D4AF37]/20 mb-4">
              Success Stories
            </Badge>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Trusted by Leaders Worldwide
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Hear from executives who've transformed their leadership with the High-Impact Leadership System™
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id} className="border-2 border-gray-100 hover:border-[#D4AF37] hover:shadow-xl transition-all duration-300">
                <CardContent className="p-8">
                  <div className="flex items-center space-x-4 mb-6">
                    <Avatar className="w-16 h-16 border-2 border-[#D4AF37]">
                      <AvatarImage src={testimonial.image} alt={testimonial.name} />
                      <AvatarFallback>{testimonial.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-bold text-gray-900">{testimonial.name}</div>
                      <div className="text-sm text-gray-600">{testimonial.role}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-[#D4AF37] text-[#D4AF37]" />
                    ))}
                  </div>
                  
                  <p className="text-gray-700 leading-relaxed italic">"{testimonial.text}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Preview Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-[#FFF8E7]">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <Badge className="bg-[#D4AF37]/10 text-[#B8860B] border-[#D4AF37]/20 mb-4">
                Latest Insights
              </Badge>
              <h2 className="text-4xl font-bold text-gray-900">From the Blog</h2>
            </div>
            <Link to="/blog">
              <Button variant="ghost" className="text-[#B8860B] hover:text-[#9A7509] hover:bg-[#FFF8E7]">
                View All Articles
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {blogPosts.slice(0, 3).map((post) => (
              <Link key={post.id} to={`/blog/${post.slug}`}>
                <Card className="border-2 border-gray-100 hover:border-[#D4AF37] hover:shadow-xl transition-all duration-300 h-full group overflow-hidden">
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={post.image} 
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-white/90 text-[#B8860B] backdrop-blur-sm">
                        {post.category}
                      </Badge>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <div className="text-sm text-gray-500 mb-3">{post.readTime}</div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#B8860B] transition-colors duration-300">
                      {post.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">{post.excerpt}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#D4AF37] to-[#B8860B] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Transform Your Leadership?
          </h2>
          <p className="text-xl text-white/90 mb-8 leading-relaxed">
            Book a complimentary discovery call to explore how the High-Impact Leadership System™ can help you regain clarity, confidence, and influence.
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
