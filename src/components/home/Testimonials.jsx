import { Star } from 'lucide-react'

export default function Testimonials() {
  const testimonials = [
    {
      text: "Up maids me an ample stood given. Certainty say suffering his him collected intention promotion.",
      author: "Chris Evans",
      role: "Client from USA",
      bgColor: "from-purple-200 to-purple-300 dark:from-purple-900 dark:to-purple-800"
    },
    {
      text: "Certainty say suffering his him collected intention promotion. Hill sold ham men made lose case. Views abode law heard jokes too.",
      author: "Andrew Chris",
      role: "Client from Uganda",
      bgColor: "bg-white dark:bg-gray-800"
    },
    {
      text: "He result entire offering add misery as certainly say suffering my to do cultivate intention promotion. He sold trim men made.",
      author: "Chris Evans",
      role: "Client from USA",
      bgColor: "from-purple-200 to-purple-300 dark:from-purple-900 dark:to-purple-800"
    }
  ]

  return (
    <section className="py-20 bg-white dark:bg-gray-900 section-padding">
      <div className="container-max">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4 text-gray-900 dark:text-white">
          What Our Clients Say About Us
        </h2>
        <p className="text-center text-gray-600 dark:text-gray-300 mb-16 max-w-3xl mx-auto text-lg leading-relaxed">
          Community development is often linked with community work or community planning, and may involve stakeholders, foundations.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div 
              key={idx}
              className={`${t.bgColor.includes('gradient') ? `bg-gradient-to-br ${t.bgColor}` : t.bgColor} p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300`}
            >
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-800 dark:text-gray-200 mb-6 leading-relaxed">
                {t.text}
              </p>
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">
                  {t.author}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {t.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
