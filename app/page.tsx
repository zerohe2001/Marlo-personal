import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BookOpen, MessageCircle, Globe, Calendar, Mail, Star, Target } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white px-6 py-20 lg:py-32">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-16 lg:grid-cols-2 lg:gap-24 items-center">
            <div className="space-y-8">
              <div className="space-y-8">
                <Badge variant="secondary" className="bg-gray-100 text-gray-700 hover:bg-gray-200 border-0 font-medium px-3 py-1">
                  Avon English Academy
                </Badge>
                <h1 className="text-4xl font-bold tracking-tight text-gray-900 lg:text-5xl leading-tight">
                  Learn English with{" "}
                  <span className="text-blue-600">
                    Marlo
                  </span>
                </h1>
                <p className="text-lg text-gray-600 leading-relaxed max-w-lg">
                  Fun lessons, clear explanations, and real-life English skills that make learning enjoyable and effective.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 font-medium shadow-sm hover:shadow-md transition-all active:scale-98">
                  <Calendar className="mr-2 h-4 w-4" />
                  Book a Lesson
                </Button>
                <Button variant="outline" size="lg" className="px-8 py-3 font-medium border border-gray-300 bg-white hover:bg-gray-50 transition-all active:scale-98">
                  <Mail className="mr-2 h-4 w-4" />
                  Contact Marlo
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="relative overflow-hidden rounded-3xl bg-white p-6 shadow-lg border border-gray-200">
                <div className="aspect-square bg-gray-50 rounded-2xl overflow-hidden flex items-center justify-center">
                  <img
                    src="/marlo-teaching.png"
                    alt="Marlo teaching in classroom"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="absolute -top-2 -right-2 bg-orange-500 rounded-full p-3 shadow-sm">
                  <Star className="h-5 w-5 text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About the Teacher */}
      <section className="px-6 py-20 bg-gray-50">
        <div className="mx-auto max-w-4xl text-center">
          <div className="space-y-8">
            <h2 className="text-3xl font-bold text-gray-900">Meet Your Teacher</h2>
            <div className="mx-auto w-24 h-24 rounded-full overflow-hidden bg-gray-100 ring-4 ring-white shadow-sm">
              <img src="/marlo-teaching.png" alt="Marlo" className="w-full h-full object-cover" />
            </div>
            <div className="space-y-6 text-base text-gray-600 leading-relaxed max-w-2xl mx-auto">
              <p>
                Hi there! I'm <strong className="text-gray-900">Marlo</strong>, your friendly English teacher at{" "}
                <strong className="text-blue-600">Avon English Academy</strong>. I believe learning English should be
                fun, interactive, and encouraging – not stressful or boring!
              </p>
              <p>
                My teaching style focuses on real conversations, practical vocabulary, and making grammar simple to
                understand. Whether you're a beginner or looking to polish your skills, I'll help you gain confidence in
                speaking, writing, and understanding English in everyday situations.
              </p>
              <div className="flex justify-center pt-2">
                <Button variant="outline" className="text-blue-600 border border-blue-300 hover:bg-blue-50 bg-white transition-all active:scale-98">
                  <Mail className="mr-2 h-4 w-4" />
                  ss237marlo@gmail.com
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Classroom Vibes */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl font-bold text-gray-900">Classroom Vibes</h2>
            <p className="text-base text-gray-600 max-w-lg mx-auto leading-relaxed">
              Step into our vibrant learning environment where students engage, laugh, and grow together.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card className="overflow-hidden border border-gray-200 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5">
              <CardContent className="p-0">
                <img
                  src="/speaking-practice.png"
                  alt="Speaking activities"
                  className="w-full h-44 object-cover"
                />
                <div className="p-5">
                  <h3 className="font-semibold text-base text-gray-900 mb-2">Speaking Practice</h3>
                  <p className="text-sm text-gray-600">
                    Interactive conversations that build confidence and fluency naturally.
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card className="overflow-hidden border border-gray-200 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5">
              <CardContent className="p-0">
                <img
                  src="/learning-games.png"
                  alt="Learning games"
                  className="w-full h-44 object-cover"
                />
                <div className="p-5">
                  <h3 className="font-semibold text-base text-gray-900 mb-2">Learning Games</h3>
                  <p className="text-sm text-gray-600">Fun activities that make vocabulary and grammar stick in your memory.</p>
                </div>
              </CardContent>
            </Card>
            <Card className="overflow-hidden border border-gray-200 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5">
              <CardContent className="p-0">
                <img
                  src="/cultural-exchange.png"
                  alt="Cultural exchange"
                  className="w-full h-44 object-cover"
                />
                <div className="p-5">
                  <h3 className="font-semibold text-base text-gray-900 mb-2">Cultural Exchange</h3>
                  <p className="text-sm text-gray-600">
                    Share stories and learn about different cultures while practicing English.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Lesson Highlights */}
      <section className="px-6 py-20 bg-gray-50">
        <div className="mx-auto max-w-6xl">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl font-bold text-gray-900">What You'll Learn</h2>
            <p className="text-base text-gray-600 max-w-lg mx-auto leading-relaxed">
              Comprehensive English skills designed for real-world success.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            <Card className="border border-gray-200 shadow-sm hover:shadow-md transition-all bg-white">
              <CardContent className="p-6 text-center space-y-4">
                <div className="mx-auto w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center">
                  <MessageCircle className="h-7 w-7 text-blue-600" />
                </div>
                <h3 className="font-semibold text-base text-gray-900">Conversation Practice</h3>
                <p className="text-sm text-gray-600">
                  Build confidence through natural, everyday conversations that prepare you for real-life situations.
                </p>
              </CardContent>
            </Card>
            <Card className="border border-gray-200 shadow-sm hover:shadow-md transition-all bg-white">
              <CardContent className="p-6 text-center space-y-4">
                <div className="mx-auto w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center">
                  <BookOpen className="h-7 w-7 text-green-600" />
                </div>
                <h3 className="font-semibold text-base text-gray-900">Vocabulary Building</h3>
                <p className="text-sm text-gray-600">
                  Learn practical words and phrases that you'll actually use in work, travel, and daily life.
                </p>
              </CardContent>
            </Card>
            <Card className="border border-gray-200 shadow-sm hover:shadow-md transition-all bg-white">
              <CardContent className="p-6 text-center space-y-4">
                <div className="mx-auto w-14 h-14 bg-purple-100 rounded-2xl flex items-center justify-center">
                  <Target className="h-7 w-7 text-purple-600" />
                </div>
                <h3 className="font-semibold text-base text-gray-900">Grammar Made Simple</h3>
                <p className="text-sm text-gray-600">
                  Clear explanations and easy-to-remember rules that make grammar less intimidating and more useful.
                </p>
              </CardContent>
            </Card>
            <Card className="border border-gray-200 shadow-sm hover:shadow-md transition-all bg-white">
              <CardContent className="p-6 text-center space-y-4">
                <div className="mx-auto w-14 h-14 bg-orange-100 rounded-2xl flex items-center justify-center">
                  <Globe className="h-7 w-7 text-orange-600" />
                </div>
                <h3 className="font-semibold text-base text-gray-900">Cultural Tips</h3>
                <p className="text-sm text-gray-600">
                  Understand cultural context and social cues to communicate more effectively with native speakers.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Schedule & Contact */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-4xl text-center">
          <div className="space-y-12">
            <div className="space-y-4">
              <h2 className="text-3xl font-bold text-gray-900">Ready to Start Learning?</h2>
              <p className="text-base text-gray-600 max-w-lg mx-auto leading-relaxed">
                Join Marlo's English classes at Avon English Academy and take your English skills to the next level.
              </p>
            </div>

            <div className="bg-gray-50 rounded-3xl p-8 space-y-8">
              <div className="grid gap-5 md:grid-cols-2">
                <Card className="border border-gray-200 shadow-sm bg-white">
                  <CardContent className="p-6 text-center space-y-4">
                    <div className="mx-auto w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center">
                      <Calendar className="h-6 w-6 text-blue-600" />
                    </div>
                    <h3 className="font-semibold text-base text-gray-900">Book Your Lesson</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      Schedule a personalized English lesson that fits your learning goals and availability.
                    </p>
                    <Button className="w-full bg-blue-600 hover:bg-blue-700 shadow-sm transition-all active:scale-98">Schedule Now</Button>
                  </CardContent>
                </Card>
                <Card className="border border-gray-200 shadow-sm bg-white">
                  <CardContent className="p-6 text-center space-y-4">
                    <div className="mx-auto w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center">
                      <Mail className="h-6 w-6 text-green-600" />
                    </div>
                    <h3 className="font-semibold text-base text-gray-900">Get in Touch</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      Have questions? Send Marlo an email and he'll get back to you quickly.
                    </p>
                    <Button
                      variant="outline"
                      className="w-full border border-green-300 text-green-700 hover:bg-green-50 bg-white transition-all active:scale-98"
                    >
                      ss237marlo@gmail.com
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white px-6 py-16">
        <div className="mx-auto max-w-4xl text-center space-y-6">
          <div className="space-y-2">
            <h3 className="text-xl font-semibold">Marlo's English Classroom</h3>
            <p className="text-gray-400 text-base">Avon English Academy</p>
          </div>
          <div className="flex justify-center items-center space-x-2 text-gray-300">
            <div className="w-6 h-6 bg-white/10 rounded-lg flex items-center justify-center">
              <Mail className="h-3 w-3" />
            </div>
            <span className="text-sm">ss237marlo@gmail.com</span>
          </div>
          <div className="pt-6 border-t border-gray-800 text-gray-400">
            <p className="text-sm">&copy; 2024 Marlo's English Classroom. Making English learning fun and effective.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
