import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Clock } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Badge } from '../components/ui/badge';
import { useToast } from '../hooks/use-toast';
import { contactInfo } from '../data/mock';

export const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      toast({
        title: "Message Sent Successfully!",
        description: "Thank you for reaching out. I'll get back to you within 24 hours.",
      });
      setFormData({ name: '', role: '', email: '', phone: '', message: '' });
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-32 pb-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#FFF8E7] to-white">
        <div className="max-w-7xl mx-auto text-center">
          <Badge className="bg-[#D4AF37]/10 text-[#B8860B] border-[#D4AF37]/20 mb-6">
            Get in Touch
          </Badge>
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Let's Start Your Transformation Journey
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Book a complimentary discovery call to explore how the High-Impact Leadership System™ can help you achieve sustainable peak performance.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Information */}
            <div className="lg:col-span-1 space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Contact Information</h2>
                <p className="text-gray-600 leading-relaxed mb-8">
                  Ready to regain clarity, confidence, and influence? Reach out today to schedule your discovery call.
                </p>
              </div>

              <div className="space-y-6">
                <Card className="border-2 border-gray-100 hover:border-[#D4AF37] hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-[#D4AF37] to-[#B8860B] rounded-lg flex items-center justify-center flex-shrink-0">
                        <Mail className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900 mb-1">Email</div>
                        <a 
                          href={`mailto:${contactInfo.email}`}
                          className="text-[#B8860B] hover:text-[#9A7509] transition-colors duration-200"
                        >
                          {contactInfo.email}
                        </a>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-gray-100 hover:border-[#D4AF37] hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-[#D4AF37] to-[#B8860B] rounded-lg flex items-center justify-center flex-shrink-0">
                        <Phone className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900 mb-1">Phone</div>
                        <a 
                          href={`tel:${contactInfo.phone}`}
                          className="text-[#B8860B] hover:text-[#9A7509] transition-colors duration-200"
                        >
                          {contactInfo.phone}
                        </a>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-gray-100 hover:border-[#D4AF37] hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-[#D4AF37] to-[#B8860B] rounded-lg flex items-center justify-center flex-shrink-0">
                        <Clock className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900 mb-1">Response Time</div>
                        <p className="text-gray-600">Within 24 hours</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* WhatsApp CTA */}
              <Card className="border-2 border-[#25D366] bg-gradient-to-br from-[#25D366]/5 to-white">
                <CardContent className="p-6 text-center">
                  <h3 className="font-bold text-gray-900 mb-2">Prefer WhatsApp?</h3>
                  <p className="text-gray-600 mb-4 text-sm">Get instant responses via WhatsApp</p>
                  <a 
                    href={`https://wa.me/${contactInfo.whatsapp}?text=${encodeURIComponent("Hi! I'd like to learn more about your coaching services.")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button className="w-full bg-[#25D366] hover:bg-[#20BA5A] text-white">
                      Chat on WhatsApp
                    </Button>
                  </a>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card className="border-2 border-gray-200 shadow-xl">
                <CardContent className="p-8 md:p-12">
                  <h2 className="text-3xl font-bold text-gray-900 mb-8">Book Your Discovery Call</h2>
                  
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                          id="name"
                          name="name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="John Doe"
                          className="h-12 border-2 border-gray-200 focus:border-[#D4AF37] transition-colors duration-200"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="role">Your Role *</Label>
                        <Input
                          id="role"
                          name="role"
                          type="text"
                          required
                          value={formData.role}
                          onChange={handleChange}
                          placeholder="VP of Operations"
                          className="h-12 border-2 border-gray-200 focus:border-[#D4AF37] transition-colors duration-200"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address *</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="john@company.com"
                          className="h-12 border-2 border-gray-200 focus:border-[#D4AF37] transition-colors duration-200"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number *</Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+1 (555) 123-4567"
                          className="h-12 border-2 border-gray-200 focus:border-[#D4AF37] transition-colors duration-200"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Tell Me About Your Challenge *</Label>
                      <Textarea
                        id="message"
                        name="message"
                        required
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Describe the leadership challenges you're facing and what you hope to achieve through coaching..."
                        rows={6}
                        className="border-2 border-gray-200 focus:border-[#D4AF37] transition-colors duration-200"
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full h-14 bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-white hover:from-[#B8860B] hover:to-[#9A7509] shadow-lg hover:shadow-xl transition-all duration-300 text-lg font-semibold"
                    >
                      {isSubmitting ? 'Sending...' : 'Send Message'}
                      <Send className="ml-2 w-5 h-5" />
                    </Button>

                    <p className="text-sm text-gray-600 text-center">
                      By submitting this form, you agree to receive communication from CoachPer about coaching services.
                    </p>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Quick Links */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-[#FFF8E7]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Before You Reach Out</h2>
            <p className="text-xl text-gray-600">Quick answers to common questions</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-2 border-gray-100 hover:border-[#D4AF37] transition-all duration-300">
              <CardContent className="p-6">
                <h3 className="font-bold text-gray-900 mb-2">Who do you work with?</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Mid-to-senior leaders (Managers, Directors, VPs, Founders) experiencing stress-driven performance decline.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-gray-100 hover:border-[#D4AF37] transition-all duration-300">
              <CardContent className="p-6">
                <h3 className="font-bold text-gray-900 mb-2">What's the typical commitment?</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  The High-Impact Leadership System™ typically spans 3-6 months with weekly or bi-weekly sessions.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-gray-100 hover:border-[#D4AF37] transition-all duration-300">
              <CardContent className="p-6">
                <h3 className="font-bold text-gray-900 mb-2">Is coaching confidential?</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Absolutely. All coaching conversations are completely confidential and conducted in a safe, judgment-free space.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-gray-100 hover:border-[#D4AF37] transition-all duration-300">
              <CardContent className="p-6">
                <h3 className="font-bold text-gray-900 mb-2">Can I do virtual sessions?</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Yes! All coaching sessions are available virtually via Zoom, making it convenient regardless of location.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};
