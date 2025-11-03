import PageHeader from "@/components/PageHeader";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Calendar, Bell, AlertCircle } from "lucide-react";

const Announcements = () => {
  const announcements = [
    {
      date: "March 15, 2024",
      type: "important",
      title: "Enrollment for School Year 2024-2025 Now Open",
      content: "Enrollment for the upcoming school year is now open for both new and returning students. Visit the Registrar's Office during office hours to complete your enrollment.",
    },
    {
      date: "March 10, 2024",
      type: "event",
      title: "Upcoming Foundation Day Celebration",
      content: "Join us in celebrating our school's Foundation Day on March 25, 2024. Various activities and competitions will be held throughout the week.",
    },
    {
      date: "March 5, 2024",
      type: "academic",
      title: "Third Quarter Examination Schedule Released",
      content: "The schedule for third quarter examinations has been posted. Students are advised to check their respective class schedules and prepare accordingly.",
    },
    {
      date: "February 28, 2024",
      type: "event",
      title: "Science Fair 2024",
      content: "BCSI will host its annual Science Fair on April 5-6, 2024. All students are encouraged to participate and showcase their innovative projects.",
    },
    {
      date: "February 20, 2024",
      type: "academic",
      title: "Parent-Teacher Conference",
      content: "Parent-Teacher Conference is scheduled for March 8, 2024. Parents are requested to attend for updates on their children's academic progress.",
    },
    {
      date: "February 15, 2024",
      type: "important",
      title: "Scholarship Application Deadline",
      content: "Reminder: The deadline for scholarship applications is March 1, 2024. Submit all requirements to the Scholarship Committee before the due date.",
    },
  ];

  const importantDates = [
    { event: "Foundation Day", date: "March 25, 2024" },
    { event: "Third Quarter Exams", date: "March 18-22, 2024" },
    { event: "Science Fair", date: "April 5-6, 2024" },
    { event: "Holy Week Break", date: "March 28 - April 2, 2024" },
    { event: "Fourth Quarter Begins", date: "April 8, 2024" },
    { event: "Recognition Day", date: "May 30, 2024" },
  ];

  const getIcon = (type: string) => {
    switch (type) {
      case "important":
        return <AlertCircle className="h-5 w-5" />;
      case "event":
        return <Calendar className="h-5 w-5" />;
      default:
        return <Bell className="h-5 w-5" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "important":
        return "bg-destructive text-destructive-foreground";
      case "event":
        return "bg-accent text-accent-foreground";
      default:
        return "bg-primary text-primary-foreground";
    }
  };

  return (
    <div className="min-h-screen">
      <PageHeader
        title="Announcements"
        subtitle="Stay Updated with School News and Events"
      />

      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Announcements */}
          <div className="lg:col-span-2 space-y-6">
            {announcements.map((announcement, index) => (
              <Card key={index} className="border-0 shadow-lg">
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start space-x-3 flex-1">
                      <div className={`inline-flex items-center justify-center w-10 h-10 rounded-full flex-shrink-0 ${getTypeColor(announcement.type)}`}>
                        {getIcon(announcement.type)}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-serif font-bold text-primary mb-1">
                          {announcement.title}
                        </h3>
                        <p className="text-sm text-muted-foreground">{announcement.date}</p>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{announcement.content}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Important Dates Sidebar */}
          <div className="lg:col-span-1">
            <Card className="border-0 shadow-lg sticky top-24">
              <CardHeader>
                <h3 className="text-2xl font-serif font-bold text-primary flex items-center space-x-2">
                  <Calendar className="h-6 w-6" />
                  <span>Important Dates</span>
                </h3>
              </CardHeader>
              <CardContent>
                <ul className="space-y-4">
                  {importantDates.map((item, index) => (
                    <li key={index} className="border-l-4 border-primary pl-4">
                      <h4 className="font-semibold text-primary">{item.event}</h4>
                      <p className="text-sm text-muted-foreground">{item.date}</p>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Announcements;
