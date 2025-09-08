import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Mail, Phone, MapPin, User, TrendingUp, Target, Lightbulb, BarChart3, Users, Briefcase } from "lucide-react"

export default function Home() {
  const skills = [
    { name: "사용자 리서치", level: 95 },
    { name: "서비스 기획", level: 90 },
    { name: "UX/UI 설계", level: 85 },
    { name: "데이터 분석", level: 80 },
    { name: "프로젝트 관리", level: 88 },
    { name: "비즈니스 분석", level: 92 }
  ]

  const strengths = [
    {
      icon: <Users className="w-8 h-8 text-blue-600" />,
      title: "사용자 중심 사고",
      description: "깊이 있는 사용자 리서치를 통해 진짜 문제를 발견하고 해결책을 제시합니다."
    },
    {
      icon: <BarChart3 className="w-8 h-8 text-green-600" />,
      title: "데이터 기반 의사결정",
      description: "정량적 데이터와 정성적 인사이트를 결합하여 근거 있는 기획을 진행합니다."
    },
    {
      icon: <Target className="w-8 h-8 text-purple-600" />,
      title: "비즈니스 임팩트",
      description: "기획한 서비스가 실제 비즈니스 성과로 이어질 수 있도록 전략적으로 접근합니다."
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-bold text-gray-800">김서비스</div>
            <div className="flex space-x-8">
              <a href="#about" className="text-gray-600 hover:text-blue-600 transition-colors">소개</a>
              <a href="#skills" className="text-gray-600 hover:text-blue-600 transition-colors">스킬</a>
              <a href="#portfolio" className="text-gray-600 hover:text-blue-600 transition-colors">포트폴리오</a>
              <a href="#contact" className="text-gray-600 hover:text-blue-600 transition-colors">연락처</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-800 leading-tight">
                사용자 중심의
                <span className="text-blue-600 block">서비스 기획자</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                데이터 기반의 인사이트와 사용자 경험을 결합하여
                혁신적인 디지털 서비스를 기획하고 구현합니다.
              </p>
              <div className="flex space-x-4">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3">
                  포트폴리오 보기
                </Button>
                <Button variant="outline" className="border-gray-300 text-gray-700 px-8 py-3">
                  연락하기
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="w-64 h-64 mx-auto bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center">
                <User className="w-24 h-24 text-white" />
              </div>
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center">
                <Lightbulb className="w-8 h-8 text-white" />
              </div>
              <div className="absolute bottom-4 -left-4 w-12 h-12 bg-green-400 rounded-full flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">About Me</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              5년간의 서비스 기획 경험을 바탕으로 사용자의 니즈를 파악하고,
              비즈니스 목표와 연결하여 성공적인 디지털 제품을 만들어왔습니다.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {strengths.map((strength, index) => (
              <Card key={index} className="p-6 text-center hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex justify-center mb-4">
                    {strength.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">
                    {strength.title}
                  </h3>
                  <p className="text-gray-600">
                    {strength.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-16 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Skills</h2>
            <p className="text-lg text-gray-600">전문성을 바탕으로 한 핵심 역량들</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {skills.map((skill, index) => (
              <Card key={index} className="p-6">
                <CardContent className="pt-6">
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="text-lg font-semibold text-gray-800">{skill.name}</h3>
                    <Badge variant="secondary" className="bg-blue-100 text-blue-600">
                      {skill.level}%
                    </Badge>
                  </div>
                  <Progress value={skill.level} className="h-2" />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-16 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Portfolio</h2>
            <p className="text-lg text-gray-600">주요 프로젝트와 성과</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center">
                <Briefcase className="w-16 h-16 text-blue-600" />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">E-커머스 플랫폼 개선</h3>
                <p className="text-gray-600 mb-4">사용자 경험 개선을 통한 전환율 25% 향상</p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline">UX 리서치</Badge>
                  <Badge variant="outline">데이터 분석</Badge>
                  <Badge variant="outline">A/B 테스트</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center">
                <Users className="w-16 h-16 text-green-600" />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">모바일 앱 신규 기획</h3>
                <p className="text-gray-600 mb-4">MAU 50만명 달성, 4.8점 스토어 평점</p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline">서비스 기획</Badge>
                  <Badge variant="outline">UI/UX 설계</Badge>
                  <Badge variant="outline">프로젝트 관리</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-gradient-to-br from-purple-100 to-purple-200 flex items-center justify-center">
                <BarChart3 className="w-16 h-16 text-purple-600" />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">데이터 기반 개인화</h3>
                <p className="text-gray-600 mb-4">개인화 추천 시스템으로 사용자 만족도 40% 증가</p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline">데이터 분석</Badge>
                  <Badge variant="outline">개인화</Badge>
                  <Badge variant="outline">ML 기획</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Contact</h2>
          <p className="text-lg text-gray-600 mb-8">
            새로운 프로젝트나 협업 기회에 대해 이야기해보세요
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <Mail className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">이메일</h3>
              <p className="text-gray-600">kim.service@email.com</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <Phone className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">전화번호</h3>
              <p className="text-gray-600">010-1234-5678</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
                <MapPin className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">위치</h3>
              <p className="text-gray-600">서울, 대한민국</p>
            </div>
          </div>
          <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3">
            포트폴리오 자세히 보기
          </Button>
        </div>
      </section>
    </div>
  )
}
