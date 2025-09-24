"use client";
"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { GithubIcon, LinkedinIcon, MailIcon, ExternalLinkIcon, MenuIcon, ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export default function Portfolio() {
  const projects = [
    {
      title: "Kişisel Web Sitesi",
      description: "PHP (Laravel) kullanarak geliştirilen kişisel web sitesi",
      skills: ["PHP", "Laravel", "HTML", "CSS", "JavaScript"],
      link: "https://cumaliyelbiz.com.tr",
    },
    {
      title: "Mobil Uygulama",
      description: "Flutter ile geliştirilen cross-platform mobil uygulama",
      skills: ["Flutter", "Dart", "Firebase"],
      link: "https://github.com/cumaliyelbiz",
    },
    {
      title: "Oyun Eklentisi",
      description: "C# ile geliştirilen oyun eklentisi",
      skills: ["C#", "Unity"],
      link: "https://github.com/cumaliyelbiz",
    },
    {
      title: "API Projesi",
      description: "Node.js ve Express.js kullanılarak geliştirilen RESTful API",
      skills: ["Node.js", "Express.js", "MongoDB"],
      link: "https://github.com/cumaliyelbiz",
    },
    // Daha fazla proje ekleyebilirsiniz
  ];

  const innovativeProjects = [
    { 
      name: "E-ticaret Platformu", 
      description: "Büyük ölçekli bir e-ticaret sitesi için backend geliştirme",
      link: "https://cumaliyelbiz.com.tr"
    },
    { 
      name: "Sosyal Medya Analiz Aracı", 
      description: "Sosyal medya verilerini analiz eden makine öğrenimi tabanlı bir araç",
      link: "https://cumaliyelbiz.com.tr"
    },
    { 
      name: "IoT Ev Otomasyon Sistemi", 
      description: "Raspberry Pi kullanarak geliştirilen akıllı ev sistemi",
      link: "https://cumaliyelbiz.com.tr"
    },
    { 
      name: "Blockchain Tabanlı Oylama Sistemi", 
      description: "Güvenli ve şeffaf bir oylama sistemi için blockchain uygulaması",
      link: "https://cumaliyelbiz.com.tr"
    },
    // Daha fazla inovatif proje ekleyebilirsiniz
  ];

  const skills = [
    { category: "Web Geliştirme", items: ["HTML", "CSS", "JavaScript", "React", "Vue.js", "Node.js", "PHP", "Laravel"] },
    { category: "Mobil Uygulama Geliştirme", items: ["Flutter", "Dart", "React Native"] },
    { category: "Backend Geliştirme", items: ["Node.js", "Express.js", "PHP", "Laravel", "Python", "Django"] },
    { category: "Veritabanı Yönetimi", items: ["MySQL", "MongoDB", "PostgreSQL"] },
    { category: "DevOps", items: ["Docker", "Kubernetes", "CI/CD", "AWS", "Linux"] },
  ];

  const languages = [
    { name: "Türkçe", level: "Anadil" },
    { name: "İngilizce", level: "B1-B2" },
    { name: "Almanca", level: "Başlangıç" },
  ];

  const [currentProjectPage, setCurrentProjectPage] = useState(1);
  const [currentInnovativePage, setCurrentInnovativePage] = useState(1);
  const projectsPerPage = 3;
  const innovativeProjectsPerPage = 2;

  const indexOfLastProject = currentProjectPage * projectsPerPage;
  const indexOfFirstProject = indexOfLastProject - projectsPerPage;
  const currentProjects = projects.slice(indexOfFirstProject, indexOfLastProject);

  const indexOfLastInnovative = currentInnovativePage * innovativeProjectsPerPage;
  const indexOfFirstInnovative = indexOfLastInnovative - innovativeProjectsPerPage;
  const currentInnovativeProjects = innovativeProjects.slice(indexOfFirstInnovative, indexOfLastInnovative);

  const paginate = (pageNumber: number, setter: React.Dispatch<React.SetStateAction<number>>) => setter(pageNumber);

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-gray-900">
      <style jsx global>{`
        /* Kritik CSS'i inline olarak ekliyoruz */
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
          line-height: 1.5;
          color: #333;
          background-color: #fff;
        }
        .dark body {
          color: #e0e0e0;
          background-color: #1a202c;
        }
        /* Diğer kritik stiller buraya eklenebilir */
      `}</style>
      <header className="sticky top-0 z-40 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:bg-gray-900/95 dark:border-gray-800">
        <div className="container flex h-14 items-center justify-between px-4 md:px-6 max-w-7xl mx-auto">
          <Link className="flex items-center justify-center" href="#">
            <span className="font-bold text-xl text-gray-900 dark:text-white">Cumali YELBİZ</span>
          </Link>
          <nav className="hidden md:flex gap-6 sm:gap-8">
            <Link className="text-sm font-medium text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white hover:underline underline-offset-4" href="#about">
              Hakkımda
            </Link>
            <Link className="text-sm font-medium text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white hover:underline underline-offset-4" href="#projects">
              Projeler
            </Link>
            <Link className="text-sm font-medium text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white hover:underline underline-offset-4" href="#innovative-projects">
              Çözümler
            </Link>
            <Link className="text-sm font-medium text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white hover:underline underline-offset-4" href="#skills">
              Beceriler
            </Link>
            <Link className="text-sm font-medium text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white hover:underline underline-offset-4" href="#contact">
              İletişim
            </Link>
          </nav>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="md:hidden">
                <MenuIcon className="h-4 w-4" />
                <span className="sr-only">Menüyü Aç</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle>Menü</SheetTitle>
                <SheetDescription>
                  Portfolyo sayfamda gezinmek için aşağıdaki linkleri kullanabilirsiniz.
                </SheetDescription>
              </SheetHeader>
              <nav className="flex flex-col gap-4 mt-4">
                <Link className="text-sm font-medium text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white hover:underline underline-offset-4" href="#about">
                  Hakkımda
                </Link>
                <Link className="text-sm font-medium text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white hover:underline underline-offset-4" href="#projects">
                  Projeler
                </Link>
                <Link className="text-sm font-medium text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white hover:underline underline-offset-4" href="#innovative-projects">
                  Çözümler
                </Link>
                <Link className="text-sm font-medium text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white hover:underline underline-offset-4" href="#skills">
                  Beceriler
                </Link>
                <Link className="text-sm font-medium text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white hover:underline underline-offset-4" href="#contact">
                  İletişim
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </header>
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-gray-900 text-white">
          <div className="container px-4 md:px-6 max-w-7xl mx-auto">
            <div className="flex flex-col items-center space-y-4 text-center">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none">
                  Cumali YELBİZ
                </h1>
                <p className="mx-auto max-w-[700px] text-gray-200 md:text-xl">
                  Bilgisayar Mühendisi | Full Stack Geliştirici
                </p>
              </div>
              <div className="space-x-4">
                <Link href="https://github.com/cumaliyelbi" target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" className="bg-white text-gray-900 hover:bg-gray-200">
                    <GithubIcon className="mr-2 h-4 w-4" />
                    GitHub
                  </Button>
                </Link>
                <Link href="https://linkedin.com/in/cumaliyelbi" target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" className="bg-white text-gray-900 hover:bg-gray-200">
                    <LinkedinIcon className="mr-2 h-4 w-4" />
                    LinkedIn
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
        <section id="about" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6 max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-8 text-gray-900 dark:text-white">Hakkımda</h2>
            <p className="max-w-full text-gray-700 dark:text-gray-300 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Bilgisayar Mühendisliği alanında güçlü bir akademik altyapıya sahip, yenilikçi ve çözüm odaklı bir Full Stack Geliştirici olarak, teknoloji dünyasında sürekli kendimi geliştirmeye odaklanıyorum. Yazılım geliştirme tutkum, ortaokul yıllarımda başladı ve üniversite eğitimimle birlikte profesyonel bir kariyere dönüştü.

              Geniş bir teknoloji yelpazesinde deneyim sahibiyim. Web geliştirmede PHP (Laravel), JavaScript ve modern frontend framework'leri; mobil uygulama geliştirmede Flutter; backend sistemlerde Node.js ve Express.js; veritabanı yönetiminde MySQL ve MongoDB kullanımında uzmanlık kazandım. Ayrıca, C, C# ve Java gibi temel programlama dillerinde de güçlü bir altyapıya sahibim.&apos;

              Projelerimde sadece kod yazmakla kalmıyor, aynı zamanda kullanıcı deneyimini optimize etmeye ve iş gereksinimlerini karşılamaya özel önem veriyorum. DevOps pratiklerini benimseyerek, Raspberry Pi üzerinde kendi web sunucumu kurma deneyimim, altyapı yönetimi konusundaki ilgimi ve yeteneklerimi gösteriyor.

              Sürekli öğrenme ve kendini geliştirme felsefesiyle, teknoloji trendlerini yakından takip ediyor ve yeni beceriler kazanmaya devam ediyorum. Amacım, kullanıcı dostu, ölçeklenebilir ve yenilikçi çözümler üreterek dijital dünyanın geleceğine katkıda bulunmaktır.
            </p>
          </div>
        </section>
        <section id="projects" className="w-full py-12 md:py-24 lg:py-32 bg-gray-100 dark:bg-gray-800">
          <div className="container px-4 md:px-6 max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-8 text-gray-900 dark:text-white">Projeler</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {currentProjects.map((project, index) => (
                <Card key={index} className="overflow-hidden transition-all hover:shadow-lg">
                  <CardHeader>
                    <CardTitle>{project.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{project.description}</CardDescription>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.skills.map((skill, skillIndex) => (
                        <Badge key={skillIndex} variant="secondary">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                  <CardContent>
                    <Link href={project.link} target="_blank" rel="noopener noreferrer">
                      <Button variant="outline" className="w-full">
                        <ExternalLinkIcon className="mr-2 h-4 w-4" />
                        Projeyi Görüntüle
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="flex justify-center mt-8 space-x-2">
              <Button
                onClick={() => paginate(currentProjectPage - 1, setCurrentProjectPage)}
                disabled={currentProjectPage === 1}
                variant="outline"
              >
                <ChevronLeftIcon className="h-4 w-4" />
              </Button>
              <Button
                onClick={() => paginate(currentProjectPage + 1, setCurrentProjectPage)}
                disabled={indexOfLastProject >= projects.length}
                variant="outline"
              >
                <ChevronRightIcon className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </section>
        <section id="innovative-projects" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6 max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-8 text-gray-900 dark:text-white">İnovatif Çözümler</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {currentInnovativeProjects.map((project, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle>{project.name}</CardTitle>
                    <CardDescription>{project.description}</CardDescription>
                  </CardHeader>
                  <CardFooter>
                    <Link href={project.link} target="_blank" rel="noopener noreferrer">
                      <Button variant="outline">
                        <ExternalLinkIcon className="mr-2 h-4 w-4" />
                        Detayları Gör
                      </Button>
                    </Link>
                  </CardFooter>
                </Card>
              ))}
            </div>
            <div className="flex justify-center mt-8 space-x-2">
              <Button
                onClick={() => paginate(currentInnovativePage - 1, setCurrentInnovativePage)}
                disabled={currentInnovativePage === 1}
                variant="outline"
              >
                <ChevronLeftIcon className="h-4 w-4" />
              </Button>
              <Button
                onClick={() => paginate(currentInnovativePage + 1, setCurrentInnovativePage)}
                disabled={indexOfLastInnovative >= innovativeProjects.length}
                variant="outline"
              >
                <ChevronRightIcon className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </section>
        <section id="skills" className="w-full py-12 md:py-24 lg:py-32 bg-gray-100 dark:bg-gray-800">
          <div className="container px-4 md:px-6 max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-8 text-gray-900 dark:text-white">Beceriler</h2>
            <Tabs defaultValue="technical" className="w-full">
              <TabsList className="w-full justify-start overflow-auto py-4">
                <TabsTrigger value="technical">Teknik Beceriler</TabsTrigger>
                <TabsTrigger value="languages">Konuşma Dilleri</TabsTrigger>
              </TabsList>
              <TabsContent value="technical">
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {skills.map((skillCategory, index) => (
                    <Card key={index}>
                      <CardHeader>
                        <CardTitle>{skillCategory.category}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="flex flex-wrap gap-2">
                          {skillCategory.items.map((item, itemIndex) => (
                            <Badge key={itemIndex} variant="secondary">
                              {item}
                            </Badge>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
              <TabsContent value="languages">
                <div className="space-y-4">
                  {languages.map((lang, index) => (
                    <div key={index} className="flex justify-between items-center">
                      <span className="font-medium text-gray-900 dark:text-white">{lang.name}</span>
                      <Badge>{lang.level}</Badge>
                    </div>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </section>
        <section id="experience" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6 max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-8 text-gray-900 dark:text-white">Deneyim</h2>
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Gönüllü Staj - Atık Nakit</CardTitle>
                  <CardDescription>İstanbul, TR</CardDescription>
                </CardHeader>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Zorunlu Staj - ExportAlfa</CardTitle>
                  <CardDescription>Ankara, TR</CardDescription>
                </CardHeader>
              </Card>
            </div>
          </div>
        </section>
        <section id="education" className="w-full py-12 md:py-24 lg:py-32 bg-gray-100 dark:bg-gray-800">
          <div className="container px-4 md:px-6 max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-8 text-gray-900 dark:text-white">Eğitim</h2>
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Bilgisayar Mühendisliği</CardTitle>
                  <CardDescription>Üniversite</CardDescription>
                </CardHeader>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Lise</CardTitle>
                </CardHeader>
              </Card>
            </div>
          </div>
        </section>
        <section id="contact" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6 max-w-7xl mx-auto">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-gray-900 dark:text-white">İletişime Geçin</h2>
                <p className="max-w-[900px] text-gray-700 dark:text-gray-300 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Projelerim hakkında daha fazla bilgi almak veya işbirliği yapmak için benimle iletişime geçebilirsiniz.
                </p>
              </div>
              <div className="w-full max-w-sm space-y-2">
                <Button className="w-full" asChild>
                  <Link href="mailto:cumaliyelbiz2003@gmail.com">
                    <MailIcon className="mr-2 h-4 w-4" />
                    E-posta Gönder
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="w-full py-6 border-t bg-gray-100 dark:bg-gray-800 dark:border-gray-700">
        <div className="container px-4 md:px-6 max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center">
          <p className="text-xs text-gray-700 dark:text-gray-300">© 2024 Cumali YELBİZ. Tüm hakları saklıdır.</p>
          <nav className="flex gap-4 sm:gap-6 mt-4 sm:mt-0">
            <Link className="text-xs text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white hover:underline underline-offset-4" href="#">
              Gizlilik Politikası
            </Link>
            <Link className="text-xs text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white hover:underline underline-offset-4" href="#">
              Kullanım Şartları
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}