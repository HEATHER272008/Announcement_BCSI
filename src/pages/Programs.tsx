import PageHeader from "@/components/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Microscope, Calculator, Globe, Palette, Music } from "lucide-react";

const Programs = () => {
  const juniorHighPrograms = [
    {
      icon: BookOpen,
      title: "Core Subjects",
      description: "English, Filipino, Mathematics, Science, Social Studies, and Values Education",
    },
    {
      icon: Globe,
      title: "Makabayan Subjects",
      description: "Edukasyon sa Pagpapakatao, Technology and Livelihood Education, MAPEH",
    },
  ];

  const seniorHighStrands = [
    {
      icon: Calculator,
      strand: "STEM",
      fullName: "Science, Technology, Engineering, and Mathematics",
      description: "For students interested in pursuing careers in science, engineering, technology, and mathematics fields.",
      subjects: ["Pre-Calculus", "Basic Calculus", "General Biology", "General Chemistry", "General Physics"],
    },
    {
      icon: Microscope,
      strand: "ABM",
      fullName: "Accountancy, Business, and Management",
      description: "Prepares students for business-related courses and entrepreneurship.",
      subjects: ["Fundamentals of Accountancy", "Business Math", "Business Finance", "Organization and Management"],
    },
    {
      icon: Palette,
      strand: "HUMSS",
      fullName: "Humanities and Social Sciences",
      description: "For students interested in social sciences, education, mass communication, and related fields.",
      subjects: ["Creative Writing", "World Religions", "Philippine Politics", "Community Engagement"],
    },
    {
      icon: Music,
      strand: "GAS",
      fullName: "General Academic Strand",
      description: "Offers flexibility for students who are still exploring their career options.",
      subjects: ["Humanities", "Social Sciences", "Applied Economics", "Organization and Management"],
    },
  ];

  return (
    <div className="min-h-screen">
      <PageHeader
        title="Academic Programs"
        subtitle="Junior High School and Senior High School Programs"
      />

      <div className="container mx-auto px-4 py-16">
        {/* Junior High School */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif font-bold text-primary mb-4">
              Junior High School (Grades 7-10)
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Our Junior High School curriculum provides a strong academic foundation while fostering
              values formation and character development.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {juniorHighPrograms.map((program, index) => (
              <Card key={index} className="border-0 shadow-lg">
                <CardHeader>
                  <div className="inline-flex items-center justify-center w-14 h-14 bg-primary rounded-full mb-4">
                    <program.icon className="h-7 w-7 text-primary-foreground" />
                  </div>
                  <CardTitle className="text-2xl font-serif">{program.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{program.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Senior High School */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif font-bold text-primary mb-4">
              Senior High School (Grades 11-12)
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Choose from our specialized academic strands designed to prepare you for college and your
              future career.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {seniorHighStrands.map((strand, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader>
                  <div className="inline-flex items-center justify-center w-14 h-14 bg-primary rounded-full mb-4">
                    <strand.icon className="h-7 w-7 text-primary-foreground" />
                  </div>
                  <CardTitle className="text-2xl font-serif mb-2">{strand.strand}</CardTitle>
                  <p className="text-sm font-medium text-primary">{strand.fullName}</p>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{strand.description}</p>
                  <div>
                    <h4 className="font-semibold text-primary mb-2">Specialized Subjects:</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      {strand.subjects.map((subject, idx) => (
                        <li key={idx}>• {subject}</li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Programs;
