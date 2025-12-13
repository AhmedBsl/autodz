import { MapPin, Mail, Phone, Users } from 'lucide-react'

export default function ContactPage() {
  const teamMembers = [
    { name: "Bousahla Ahmed Abdelghani" },
    { name: "Mehdid Aymen" },
    { name: "Djair mouad" },
    { name: "Kadiri Mounir" },
    { name: "Blaha Mohamed yacine" },
    { name: "Bouzien Moustafa Habib" }
  ]

  return (
    <div className="min-h-screen bg-gradient-hero section-padding">
      <div className="container-max">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-bold text-center text-gray-900 dark:text-white mb-4">
            Contactez-nous
          </h1>
          <p className="text-center text-gray-600 dark:text-gray-300 mb-12 text-lg">
            Notre équipe est là pour vous aider
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {/* Contact Information */}
            <div className="card">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Informations de contact
              </h2>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white mb-1">Adresse</p>
                    <p className="text-gray-600 dark:text-gray-300">
                      9565 S. Railroad Dr.<br />
                      Spring Valley, NY 10977<br />
                      United States
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white mb-1">Téléphone</p>
                    <p className="text-gray-600 dark:text-gray-300">0800 012345678</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Mail className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white mb-1">Email</p>
                    <p className="text-gray-600 dark:text-gray-300">contact@autodz.com</p>
                  </div>
                </div>
              </div>
            </div>

            {/* GPS Location */}
            <div className="card">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Localisation GPS
              </h2>
              <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-4 mb-4">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Coordonnées GPS:</p>
                <p className="font-mono text-gray-900 dark:text-white">
                  41.1234° N, -74.5678° W
                </p>
              </div>
              <div className="bg-gray-100 dark:bg-gray-700 rounded-lg overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3008.5!2d-74.5678!3d41.1234!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDHCsDA3JzI0LjIiTiA3NMKwMzQnMDQuMSJX!5e0!3m2!1sen!2sus!4v1234567890"
                  width="100%"
                  height="256"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Location Map"
                />
              </div>
            </div>
          </div>

          {/* Team Members */}
          <div className="card">
            <div className="flex items-center gap-3 mb-6">
              <Users className="w-8 h-8 text-primary" />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Membres de l'équipe
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {teamMembers.map((member, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
                >
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {member.name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

