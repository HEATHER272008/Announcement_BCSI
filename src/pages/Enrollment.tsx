import PageHeader from "@/components/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { FileText, UserPlus, CheckCircle, Calendar } from "lucide-react";

const Enrollment = () => {
  const newStudents = [
    {
      step: 1,
      title: "Fill Out Application Form",
      description: "Complete the enrollment application form available at the Registrar's Office or download from our website.",
    },
    {
      step: 2,
      title: "Submit Requirements",
      description: "Submit birth certificate (PSA), report card (Form 138), good moral certificate, and 2x2 photos.",
    },
    {
      step: 3,
      title: "Entrance Examination",
      description: "Take the entrance examination on the scheduled date (for incoming Grade 7 and Grade 11 students).",
    },
    {
      step: 4,
      title: "Interview and Assessment",
      description: "Attend parent-student interview with the principal or guidance counselor.",
    },
    {
      step: 5,
      title: "Payment of Fees",
      description: "Pay the required enrollment fees and other school charges at the Finance Office.",
    },
    {
      step: 6,
      title: "Enrollment Completion",
      description: "Receive enrollment documents and class schedule. Welcome to BCSI!",
    },
  ];

  const returningStudents = [
    "Pre-register during the designated enrollment period",
    "Submit report card (Form 138) from previous school year",
    "Update student information if necessary",
    "Pay enrollment fees and other school charges",
    "Receive class schedule and other enrollment documents",
  ];

  const transferees = [
    "Submit transfer credentials (Form 137) from previous school",
    "Provide report card (Form 138) and certificate of good moral character",
    "Complete enrollment application form",
    "Submit birth certificate (PSA) and 2x2 photos",
    "Take entrance examination if required",
    "Attend parent-student interview",
    "Pay enrollment fees",
  ];

  return (
    <div className="min-h-screen">
      <PageHeader
        title="Enrollment Process"
        subtitle="Your Guide to Joining BCSI"
      />

      <div className="container mx-auto px-4 py-16">
        {/* Important Dates */}
        <section className="mb-16 max-w-4xl mx-auto">
          <Card className="border-0 shadow-lg bg-primary text-primary-foreground">
            <CardContent className="p-8">
              <div className="flex items-start space-x-4">
                <Calendar className="h-12 w-12 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-2xl font-serif font-bold mb-4">Important Enrollment Dates</h3>
                  <div className="space-y-2">
                    <p><strong>Enrollment Period:</strong> [Month] - [Month]</p>
                    <p><strong>Entrance Examination:</strong> [Date]</p>
                    <p><strong>Start of Classes:</strong> [Month/Date]</p>
                    <p className="text-sm opacity-90 pt-2">
                      * Dates are subject to change. Please check with the Registrar's Office for updates.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* New Students */}
        <section className="mb-16">
          <div className="flex items-center space-x-3 mb-8">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-primary rounded-full">
              <UserPlus className="h-6 w-6 text-primary-foreground" />
            </div>
            <h2 className="text-3xl font-serif font-bold text-primary">
              For New Students
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {newStudents.map((item, index) => (
              <Card key={index} className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="inline-flex items-center justify-center w-10 h-10 bg-primary text-primary-foreground rounded-full font-bold mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-lg font-serif font-bold text-primary mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Returning Students */}
        <section className="mb-16">
          <div className="flex items-center space-x-3 mb-8">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-primary rounded-full">
              <CheckCircle className="h-6 w-6 text-primary-foreground" />
            </div>
            <h2 className="text-3xl font-serif font-bold text-primary">
              For Returning Students
            </h2>
          </div>

          <Card className="border-0 shadow-lg max-w-4xl">
            <CardContent className="p-8">
              <ul className="space-y-3">
                {returningStudents.map((step, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{step}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </section>

        {/* Transferees */}
        <section>
          <div className="flex items-center space-x-3 mb-8">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-primary rounded-full">
              <FileText className="h-6 w-6 text-primary-foreground" />
            </div>
            <h2 className="text-3xl font-serif font-bold text-primary">
              For Transferees
            </h2>
          </div>

          <Card className="border-0 shadow-lg max-w-4xl">
            <CardContent className="p-8">
              <ul className="space-y-3">
                {transferees.map((step, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{step}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </section>

        {/* Contact Info */}
        <div className="mt-16 bg-secondary rounded-lg p-8 text-center">
          <h3 className="text-2xl font-serif font-bold text-primary mb-4">
            Need Assistance?
          </h3>
          <p className="text-muted-foreground mb-2">
            For inquiries and assistance with enrollment, please contact:
          </p>
          <p className="text-primary font-medium">
            Registrar's Office: (075) 123-4567 | registrar@bcsi.edu.ph
          </p>
        </div>
      </div>
    </div>
  );
};

export default Enrollment;
