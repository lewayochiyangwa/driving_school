// Import PDF files
import HighwayCodePDF from "../assets/HIGHWAY CODE (UPDATED).pdf";
import TestPaperPDF from "../assets/Test_Paper.pdf";
import TestPaperAPDF from "../assets/Test_Paper_A.pdf";
import TestPaperZPDF from "../assets/Test_Paper_Z.pdf";
import VidExamPDF from "../assets/VID_EXAM.pdf";
import VidQuestionsPDF from "../assets/VID_Questions.pdf";
import AQuestionsPDF from "../assets/A_Questions.pdf";
import AAnswersPDF from "../assets/A_Anwsers.pdf";

export const ReadingSourcePage = () => {
  const downloadPDF = (pdfUrl: string, filename: string) => {
    const link = document.createElement('a');
    link.href = pdfUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const pdfResources = [
    {
      title: "Highway Code (Updated)",
      description: "Complete and updated Highway Code with latest regulations",
      file: HighwayCodePDF,
      category: "Official Documents",
      icon: "📚"
    },
    {
      title: "Test Paper A",
      description: "Practice test paper A with multiple choice questions",
      file: TestPaperAPDF,
      category: "Practice Tests",
      icon: "📝"
    },
    {
      title: "Test Paper Z",
      description: "Practice test paper Z with multiple choice questions",
      file: TestPaperZPDF,
      category: "Practice Tests",
      icon: "📝"
    },
    {
      title: "General Test Paper",
      description: "General practice test paper for theory preparation",
      file: TestPaperPDF,
      category: "Practice Tests",
      icon: "📝"
    },
    {
      title: "Video Exam Guide",
      description: "Video-based exam preparation guide",
      file: VidExamPDF,
      category: "Exam Preparation",
      icon: "🎥"
    },
    {
      title: "Video Questions",
      description: "Questions related to video-based learning",
      file: VidQuestionsPDF,
      category: "Exam Preparation",
      icon: "🎥"
    },
    {
      title: "Section A Questions",
      description: "Questions for Section A of the theory test",
      file: AQuestionsPDF,
      category: "Practice Questions",
      icon: "❓"
    },
    {
      title: "Section A Answers",
      description: "Answer key for Section A questions",
      file: AAnswersPDF,
      category: "Answer Keys",
      icon: "✅"
    }
  ];

  const categories = [...new Set(pdfResources.map(pdf => pdf.category))];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Reading<span className="bg-gradient-to-r from-primary/60 to-primary text-transparent bg-clip-text"> Source</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Access comprehensive study materials, practice tests, and resources to help you prepare for your driving theory exam.
          </p>
        </div>

        {/* PDF Resources Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Study Materials & PDFs</h2>
          
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <button 
              onClick={() => {/* Add filter functionality if needed */}}
              className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90"
            >
              All Materials
            </button>
            {categories.map(category => (
              <button 
                key={category}
                onClick={() => {/* Add filter functionality if needed */}}
                className="px-4 py-2 bg-muted text-muted-foreground rounded-lg hover:bg-muted/80"
              >
                {category}
              </button>
            ))}
          </div>

          {/* PDF Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {pdfResources.map((pdf, index) => (
              <div key={index} className="bg-card p-6 rounded-lg border hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-primary text-xl">{pdf.icon}</span>
                </div>
                <div className="mb-2">
                  <span className="text-xs bg-muted px-2 py-1 rounded-full text-muted-foreground">
                    {pdf.category}
                  </span>
                </div>
                <h3 className="text-lg font-semibold mb-2">{pdf.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">{pdf.description}</p>
                
                <div className="flex gap-2">
                  <button 
                    onClick={() => {
                      // View functionality disabled
                    }}
                    className="flex-1 bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90 text-sm"
                  >
                    👁️ View
                  </button>
                  <button 
                    onClick={() => downloadPDF(pdf.file, `${pdf.title}.pdf`)}
                    className="flex-1 border border-primary text-primary px-4 py-2 rounded-md hover:bg-primary/10 text-sm"
                  >
                    📥 Download
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Study Tips */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Study Tips</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-card p-6 rounded-lg border">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <span className="text-primary text-xl font-bold">⏰</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Regular Practice</h3>
              <p className="text-muted-foreground">
                Set aside dedicated time each day for studying. Consistency is key to retaining information.
              </p>
            </div>

            <div className="bg-card p-6 rounded-lg border">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <span className="text-primary text-xl font-bold">🎯</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Focus on Weak Areas</h3>
              <p className="text-muted-foreground">
                Identify topics you struggle with and spend extra time reviewing those materials.
              </p>
            </div>

            <div className="bg-card p-6 rounded-lg border">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <span className="text-primary text-xl font-bold">📊</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Track Progress</h3>
              <p className="text-muted-foreground">
                Keep track of your test scores and monitor improvement over time.
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center bg-muted/30 p-8 rounded-lg">
          <h2 className="text-2xl font-bold mb-4">Ready to Start Learning?</h2>
          <p className="text-lg text-muted-foreground mb-6">
            Access all our study materials and start your journey to becoming a confident driver.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => {
                // View functionality disabled
              }}
              className="bg-primary text-primary-foreground px-8 py-3 rounded-md hover:bg-primary/90"
            >
              View Highway Code
            </button>
            <button 
              onClick={() => downloadPDF(HighwayCodePDF, "Highway_Code.pdf")}
              className="border border-primary text-primary px-8 py-3 rounded-md hover:bg-primary/10"
            >
              Download Highway Code
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
