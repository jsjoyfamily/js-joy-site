import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Layout from "@/components/Layout";
import { PORTAL_SIGN_IN_URL } from "@/lib/school";
import {
  DollarSign,
  Calendar,
  MessageCircle,
  Phone,
  Mail,
  Clock,
  Users,
  FileText,
  Heart,
  Award,
  CheckCircle,
  Download,
  CreditCard,
  CalendarDays,
  BookOpen,
  Camera,
  Bell,
  Shield,
  Baby,
  Smile,
  Star,
  MapPin,
  Home,
  Activity,
  Utensils,
  ClipboardList,
} from "lucide-react";

export default function Admissions() {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  const tuitionRates = [
    {
      program: "Infant Care",
      ageRange: "6-12 months",
      features: [
        "Individual attention",
        "Flexible feeding",
        "Developmentally appropriate activities",
        "Daily reports",
      ],
    },
    {
      program: "Toddler Program",
      ageRange: "1-2 years",
      features: [
        "Individual activities",
        "Language development",
        "Social skills",
        "Creative activities",
      ],
    },
    {
      program: "Beginner Preschool",
      ageRange: "3-4 years",
      features: [
        "School readiness",
        "Pre-academic skills",
        "Independence building",
        "Potty training support",
      ],
    },
  ];

  const includedServices = [
    { icon: Utensils, service: "Nutritious meals and snacks" },
    { icon: Activity, service: "All learning materials and supplies" },
    { icon: Camera, service: "Daily updates and photo stories" },
    { icon: BookOpen, service: "Educational activities and outdoor play" },
    { icon: Heart, service: "Individualized care plans" },
    { icon: Shield, service: "Licensed and insured facility" },
  ];

  // Update every December for the coming year.
  const calendarYear = 2027;

  const holidayGroups = [
    {
      month: "January",
      events: [
        "New Year's Day (Fri, Jan 1)",
        "Martin Luther King Jr. Day (Mon, Jan 18)",
      ],
    },
    {
      month: "February",
      events: ["Presidents' Day (Mon, Feb 15)"],
    },
    {
      month: "March",
      events: ["César Chávez Day (Wed, Mar 31)"],
    },
    {
      month: "May",
      events: ["Memorial Day (Mon, May 31)"],
    },
    {
      month: "June",
      events: ["Juneteenth (observed Fri, Jun 18)"],
    },
    {
      month: "July",
      events: [
        "Independence Day (observed Mon, Jul 5)",
        "Summer Break — 1 week (dates announced in June)",
      ],
    },
    {
      month: "September",
      events: ["Labor Day (Mon, Sep 6)"],
    },
    {
      month: "November",
      events: [
        "Veterans Day (Thu, Nov 11)",
        "Thanksgiving Day (Thu, Nov 25)",
        "Day After Thanksgiving (Fri, Nov 26)",
      ],
    },
    {
      month: "December",
      events: [
        "Christmas & Winter Break (Fri, Dec 24 – Thu, Dec 30)",
        "New Year's Eve (Fri, Dec 31)",
      ],
    },
  ];

  const specialEvents = [
    {
      month: "May",
      event: "Mother's Day Celebration (Sun, May 9)",
      color: "bg-pink-100 text-pink-800",
    },
    {
      month: "October",
      event: "Halloween (Sun, Oct 31)",
      color: "bg-orange-100 text-orange-800",
    },
    {
      month: "Oct/Nov",
      event: "Diwali",
      color: "bg-yellow-100 text-yellow-800",
    },
  ];

  const communicationMethods = [
    {
      icon: Activity,
      title: "Daily Activity Feed",
      description: "Your child's day as it happens, in Daycare Portal",
      features: [
        "Meals and how much was eaten",
        "Naps and sleep checks",
        "Diaper and potty changes",
        "Daily health checks",
        "Teacher notes and observations",
      ],
    },
    {
      icon: Camera,
      title: "Photo Stories",
      description: "Stories about your child's day, with photos",
      features: [
        "Activity photos",
        "Milestone moments",
        "Art projects",
        "Group activities",
        "Secure sign-in for families",
      ],
    },
    {
      icon: FileText,
      title: "Documents & Forms",
      description: "Paperwork done online, not on paper",
      features: [
        "Forms from the daycare",
        "Fill them in from your phone",
        "Upload documents securely",
        "Reminder of forms still to do",
      ],
    },
    {
      icon: Calendar,
      title: "Calendar & Menus",
      description: "Plan ahead with the school calendar",
      features: ["Holiday closures", "Special celebrations", "Weekly menus"],
    },
  ];

  const parentResources = [
    {
      icon: BookOpen,
      title: "Parent Handbook",
      description: "Complete guide to our policies and procedures",
      action: "Download PDF",
      link: "/js-joy-family-daycare-policies.pdf",
      download: "Js-Joy-Family-Daycare-Policies.pdf",
    },
    {
      icon: Utensils,
      title: "Weekly Menus",
      description: "Nutritious meal plans and snack schedules",
      action: "View in Daycare Portal",
      link: PORTAL_SIGN_IN_URL,
    },
    {
      icon: Activity,
      title: "Development Guides",
      description: "Age-appropriate developmental milestone information",
      action: "Coming Soon",
      comingSoon: true,
    },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-blue-500/5"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-purple-100 text-purple-800 rounded-full text-sm font-semibold mb-6">
            <Users className="w-4 h-4" aria-hidden="true" />
            Stay Informed
          </span>
          <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 mb-6">
            Everything You
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-500">
              Need to Know
            </span>
          </h1>
          <p className="text-xl lg:text-2xl text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed">
            From program details to daily communication, we've made it easy for
            parents to stay connected and informed about their child's care and
            development.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div
              className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:scale-105"
              onClick={() => scrollToSection("tuition")}
            >
              <Heart className="w-12 h-12 text-green-500 mx-auto mb-3" />
              <h3 className="font-bold text-gray-900">Programs & Care</h3>
              <p className="text-sm text-gray-600">Age-based programs</p>
            </div>
            <div
              className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:scale-105"
              onClick={() => scrollToSection("calendar")}
            >
              <Calendar className="w-12 h-12 text-blue-500 mx-auto mb-3" />
              <h3 className="font-bold text-gray-900">Calendar & Events</h3>
              <p className="text-sm text-gray-600">Stay up to date</p>
            </div>
            <div
              className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:scale-105"
              onClick={() => scrollToSection("communication")}
            >
              <MessageCircle className="w-12 h-12 text-purple-500 mx-auto mb-3" />
              <h3 className="font-bold text-gray-900">Family Communication</h3>
              <p className="text-sm text-gray-600">Always connected</p>
            </div>
          </div>
        </div>
      </section>

      {/* Tuition Section */}
      <section id="tuition" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-semibold mb-4">
              <ClipboardList className="w-4 h-4" aria-hidden="true" />
              Program Information
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Affordable Quality Care
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Each program is thoughtfully designed to support your child's
              growth and development. Please contact us directly to learn about
              enrollment availability and program details.
            </p>
          </div>

          {/* Tuition Rates */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {tuitionRates.map((rate, index) => (
              <Card
                key={index}
                className="hover:shadow-xl transition-all duration-300 border-0 shadow-lg overflow-hidden"
              >
                <div
                  className={`h-2 ${index === 0 ? "bg-pink-500" : index === 1 ? "bg-blue-500" : "bg-green-500"}`}
                ></div>
                <CardHeader className="text-center">
                  <div
                    className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${
                      index === 0
                        ? "bg-pink-100"
                        : index === 1
                          ? "bg-blue-100"
                          : "bg-green-100"
                    }`}
                  >
                    {index === 0 ? (
                      <Baby className="w-8 h-8 text-pink-600" />
                    ) : index === 1 ? (
                      <Smile className="w-8 h-8 text-blue-600" />
                    ) : (
                      <Star className="w-8 h-8 text-green-600" />
                    )}
                  </div>
                  <CardTitle className="text-2xl font-bold">
                    {rate.program}
                  </CardTitle>
                  <CardDescription className="text-lg font-semibold text-orange-600">
                    {rate.ageRange}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">
                      What's Included:
                    </h4>
                    <ul className="space-y-2">
                      {rate.features.map((feature, idx) => (
                        <li
                          key={idx}
                          className="flex items-center gap-2 text-sm text-gray-600"
                        >
                          <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* What's Included */}
          <div className="mt-4">
            <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Care Includes
            </h3>
            <Card className="overflow-hidden max-w-3xl mx-auto">
              <CardContent className="p-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {includedServices.map((service, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 p-3 bg-green-50 rounded-lg"
                    >
                      <service.icon className="w-5 h-5 text-green-600 flex-shrink-0" />
                      <span className="text-sm text-gray-700">
                        {service.service}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 pt-6 border-t text-center">
                  <p className="text-sm text-gray-600">
                    Contact us to learn more about enrollment and program
                    details.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Calendar Section */}
      <section
        id="calendar"
        className="py-20 bg-gradient-to-br from-blue-50 to-indigo-50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold mb-4">
              <CalendarDays className="w-4 h-4" aria-hidden="true" />
              Calendar & Events
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Stay Connected
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Never miss important dates, special events, or celebrations. Our
              calendar keeps you updated on everything happening at J's Joy
              Family Daycare.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Calendar Events */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-3">
                <CalendarDays className="w-6 h-6 text-blue-600" />
                {calendarYear} Holiday Calendar
              </h3>
              <Card>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {holidayGroups.map((group, index) => (
                      <div key={index} className="flex gap-4 items-start">
                        <span className="w-24 shrink-0 text-xs font-bold text-blue-700 bg-blue-50 rounded px-2 py-1 text-center mt-0.5">
                          {group.month}
                        </span>
                        <ul className="space-y-1 flex-1">
                          {group.events.map((event, idx) => (
                            <li
                              key={idx}
                              className="flex items-center gap-2 text-sm text-gray-700"
                            >
                              <span className="w-1.5 h-1.5 bg-red-400 rounded-full shrink-0" />
                              {event}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 pt-4 border-t text-xs text-gray-500">
                    All listed dates are closures. We let families know directly
                    about any emergency closure.
                  </div>
                </CardContent>
              </Card>

              <Card className="mt-6">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Star className="w-5 h-5 text-yellow-500" />
                    Special Events
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="space-y-3">
                    {specialEvents.map((ev, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between"
                      >
                        <div className="flex items-center gap-3">
                          <span className="w-16 text-xs font-semibold text-gray-500 shrink-0">
                            {ev.month}
                          </span>
                          <span className="text-sm text-gray-800">
                            {ev.event}
                          </span>
                        </div>
                        <span
                          className={`px-2 py-0.5 rounded-full text-xs font-medium ${ev.color}`}
                        >
                          Celebration
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Operating Hours & Schedule */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-3">
                <Clock className="w-6 h-6 text-green-600" />
                Operating Schedule
              </h3>

              <Card className="mb-6">
                <CardHeader>
                  <CardTitle className="text-lg">Regular Hours</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center py-2 border-b">
                      <span className="font-medium">Monday - Friday</span>
                      <span className="text-green-600 font-semibold">
                        8:30 AM - 5:30 PM
                      </span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b">
                      <span className="font-medium">Saturday</span>
                      <span className="text-red-600">Closed</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b">
                      <span className="font-medium">Sunday</span>
                      <span className="text-red-600">Closed</span>
                    </div>
                    <div className="flex justify-between items-center py-2">
                      <span className="font-medium">Care options</span>
                      <span className="text-green-600 font-semibold">
                        Full-time &amp; part-time
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="mb-6">
                <CardHeader>
                  <CardTitle className="text-lg">Holiday Policy</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm text-gray-600">
                    <p>
                      • We are closed on all major California state holidays
                    </p>
                    <p>• Two weeks advance notice for special closures</p>
                    <p>• No make-up days available for planned closures</p>
                    <p>
                      • Families are contacted directly about emergency closures
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="mb-6">
                <CardHeader>
                  <CardTitle className="text-lg">Birthday Policy</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm text-gray-600">
                    <p>• We love celebrating your child's special day!</p>
                    <p>
                      • Parents are welcome to bring a store-bought treat to
                      share with the group
                    </p>
                    <p>
                      • Please notify us at least 2 days in advance so we can
                      plan accordingly
                    </p>
                    <p>
                      • We are a vegetarian facility — please ensure treats are
                      vegetarian-friendly
                    </p>
                    <p>• Note: We are NOT a nut-free or dairy-free facility</p>
                    <p>
                      • Homemade treats are not permitted due to allergy and
                      safety policies
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Family Communication Section */}
      <section id="communication" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-purple-100 text-purple-800 rounded-full text-sm font-semibold mb-4">
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              Family Communication
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Always Connected to Your Child's Day
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Families follow their child's day in{" "}
              <a
                href={PORTAL_SIGN_IN_URL}
                className="text-purple-700 font-semibold underline hover:text-purple-900"
              >
                Daycare Portal
              </a>{" "}
              from any phone or computer. Questions? Call or text us anytime at
              +1 650 761 0969.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {communicationMethods.map((method, index) => (
              <Card
                key={index}
                className="text-center hover:shadow-xl transition-all duration-300 border-0 shadow-lg hover:-translate-y-2"
              >
                <CardHeader>
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <method.icon className="w-8 h-8 text-purple-600" />
                  </div>
                  <CardTitle className="text-lg font-bold">
                    {method.title}
                  </CardTitle>
                  <CardDescription className="text-sm">
                    {method.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="text-left space-y-1">
                    {method.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className="flex items-center gap-2 text-xs text-gray-600"
                      >
                        <CheckCircle className="w-3 h-3 text-green-500 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Parent Resources */}
          <div className="bg-gradient-to-r from-purple-500 to-blue-500 rounded-2xl p-8 text-white">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold mb-4">Parent Resources</h3>
              <p className="text-purple-100 max-w-2xl mx-auto">
                Everything you need to support your child's development at home
                and stay informed about our programs.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-6">
              {parentResources.map((resource, index) => (
                <div
                  key={index}
                  className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-center hover:bg-white/20 transition-all duration-300 w-full sm:w-64"
                >
                  <resource.icon className="w-12 h-12 text-white mx-auto mb-4" />
                  <h4 className="font-semibold mb-2">{resource.title}</h4>
                  <p className="text-sm text-purple-100 mb-4">
                    {resource.description}
                  </p>
                  {resource.link ? (
                    <Button
                      asChild
                      size="sm"
                      variant="secondary"
                      className="bg-white text-purple-600 hover:bg-gray-100"
                    >
                      <a
                        href={resource.link}
                        {...(resource.download
                          ? { download: resource.download }
                          : {})}
                      >
                        {resource.action}
                      </a>
                    </Button>
                  ) : resource.comingSoon ? (
                    <span className="inline-block px-3 py-1 bg-white/20 text-white text-xs font-semibold rounded-full border border-white/30">
                      Coming Soon
                    </span>
                  ) : (
                    <Button
                      size="sm"
                      variant="secondary"
                      className="bg-white text-purple-600 hover:bg-gray-100"
                    >
                      {resource.action}
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Enrollment CTA */}
      <section className="py-20 bg-gradient-to-r from-orange-500 to-pink-500 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl lg:text-6xl font-bold text-white mb-6">
            Ready to Join?
          </h2>
          <p className="text-xl lg:text-2xl text-white/90 mb-10 max-w-3xl mx-auto leading-relaxed">
            We'd love to welcome you and your child to J's Joy Family Daycare.
            Contact us today to schedule a visit and learn more about
            enrollment.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
            <Button
              asChild
              size="lg"
              className="bg-white text-orange-600 hover:bg-gray-100 px-8 py-4 h-auto text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSfA_LzmW0BjxkdBaHyHiKzBGUBHLdAw1N1HDaiPuHR8C-AG1A/viewform"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <Calendar className="w-5 h-5" />
                Schedule a Tour
              </a>
            </Button>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-white/90">
            <div className="flex items-center gap-2">
              <Phone className="w-5 h-5" />
              <span>+1 650 761 0969</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5" />
              <span>3428 Golf Dr, San Jose, CA 95127</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-5 h-5" />
              <span>jayabijjala@gmail.com</span>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
