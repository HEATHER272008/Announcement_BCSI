import PageHeader from "@/components/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Music, Palette, BookOpen, Heart, Trophy } from "lucide-react";

const Organizations = () => {
  const organizations = [
    {
      icon: Users,
      name: "Student Government",
      description: "The official student body organization that represents student interests and organizes school-wide events and activities.",
    },
    {
      icon: Music,
      name: "Choir and Music Club",
      description: "Develops students' musical talents through singing, instrumental performance, and liturgical music ministry.",
    },
    {
      icon: Palette,
      name: "Arts and Culture Club",
      description: "Promotes creativity and artistic expression through various art forms including painting, drawing, and cultural performances.",
    },
    {
      icon: BookOpen,
      name: "Science and Mathematics Club",
      description: "Engages students in scientific inquiry and mathematical problem-solving through competitions and research projects.",
    },
    {
      icon: Heart,
      name: "Youth for Christ",
      description: "A faith-based organization that promotes spiritual growth and Christian living among students.",
    },
    {
      icon: Trophy,
      name: "Sports Club",
      description: "Develops athletic skills and sportsmanship through various sports activities and inter-school competitions.",
    },
    {
      icon: Users,
      name: "Journalism Club",
      description: "Manages school publications and develops students' writing and communication skills.",
    },
    {
      icon: BookOpen,
      name: "English Literary Club",
      description: "Enhances students' appreciation for literature and develops their English language proficiency.",
    },
    {
      icon: Heart,
      name: "Environmental Club",
      description: "Promotes environmental awareness and sustainable practices through various eco-friendly initiatives.",
    },
    {
      icon: Users,
      name: "Debate and Public Speaking Society",
      description: "Develops critical thinking, argumentation, and public speaking skills through debates and oratorical competitions.",
    },
  ];

  return (
    <div className="min-h-screen">
      <PageHeader
        title="Student Organizations"
        subtitle="Join Our Vibrant School Community"
      />

      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto mb-12 text-center">
          <p className="text-lg text-muted-foreground">
            BCSI offers a wide range of student organizations that provide opportunities for leadership
            development, skill enhancement, and personal growth. Students are encouraged to participate
            in at least one organization to maximize their learning experience beyond the classroom.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {organizations.map((org, index) => (
            <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-primary rounded-full">
                      <org.icon className="h-6 w-6 text-primary-foreground" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-xl font-serif">{org.name}</CardTitle>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{org.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 bg-secondary rounded-lg p-8">
          <h3 className="text-2xl font-serif font-bold text-primary mb-4 text-center">
            How to Join
          </h3>
          <div className="max-w-3xl mx-auto text-center text-muted-foreground">
            <p className="mb-4">
              Students can join organizations during the enrollment period or at the beginning of each
              school year. Each organization holds recruitment drives and orientation sessions to welcome
              new members.
            </p>
            <p>
              For more information about specific organizations, please contact the Student Affairs Office
              or the respective organization moderators.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Organizations;
