// Testimonials
function Testimonials() {
    const quotes = [
      { text: 'Fantastic customer support. John helped me amend my policy quickly.', author: 'S. O.' },
      { text: 'Thanks Insure! While traveling, I received immediate assistance and a certificate.', author: 'L. H.' },
      { text: 'Great turnaround on my refund request and excellent coverage.', author: 'A. P.' },
    ]
  
    return (
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h4 className="text-lg font-bold text-center">They travel with us and they\'re happy!</h4>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          {quotes.map((q, i) => (
            <blockquote key={i} className="p-4 border rounded-lg bg-slate-50">
              <p className="text-sm text-slate-700">“{q.text}”</p>
              <cite className="block mt-3 text-xs text-slate-500">— {q.author}</cite>
            </blockquote>
          ))}
        </div>
      </div>
    )
  }
  export default Testimonials;