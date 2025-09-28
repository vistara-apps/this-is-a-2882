import { useState } from 'react'
import { Camera, Upload, Sparkles, RefreshCw } from 'lucide-react'
import AIRecommendationCard from '../components/AIRecommendationCard'
import { mockProducts } from '../data/mockData'

const AIRecommendationsPage = () => {
  const [uploadedImage, setUploadedImage] = useState(null)
  const [analysisComplete, setAnalysisComplete] = useState(false)
  const [loading, setLoading] = useState(false)
  const [recommendations, setRecommendations] = useState([])
  const [productRecommendations, setProductRecommendations] = useState([])

  const handleImageUpload = (event) => {
    const file = event.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setUploadedImage(e.target.result)
        analyzeImage()
      }
      reader.readAsDataURL(file)
    }
  }

  const analyzeImage = async () => {
    setLoading(true)
    
    // Simulate AI analysis
    setTimeout(() => {
      setRecommendations([
        {
          id: '1',
          title: 'Soft Layered Bob',
          description: 'Based on your face shape and hair texture, a soft layered bob would frame your features beautifully while being easy to maintain.',
          image: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=400&h=300&fit=crop',
          matchPercentage: 94,
          tags: ['Face Shape Match', 'Low Maintenance', 'Trendy']
        },
        {
          id: '2',
          title: 'Honey Balayage',
          description: 'Your skin tone would be perfectly complemented by warm honey tones. This balayage technique adds dimension without harsh lines.',
          image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=400&h=300&fit=crop',
          matchPercentage: 89,
          tags: ['Skin Tone Match', 'Natural Look', 'Balayage']
        },
        {
          id: '3',
          title: 'Natural Makeup Look',
          description: 'A fresh, natural makeup approach would enhance your features without overpowering your natural beauty.',
          image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=400&h=300&fit=crop',
          matchPercentage: 92,
          tags: ['Natural Look', 'Everyday Wear', 'Fresh']
        }
      ])
      
      setProductRecommendations(mockProducts.map(product => ({
        ...product,
        matchReason: `Perfect for your skin tone and style preferences`
      })))
      
      setAnalysisComplete(true)
      setLoading(false)
    }, 2000)
  }

  const generateNewRecommendations = () => {
    setLoading(true)
    // Simulate generating new recommendations
    setTimeout(() => {
      setRecommendations(prev => prev.map(rec => ({
        ...rec,
        matchPercentage: Math.floor(Math.random() * 20) + 80,
        title: rec.title + ' (Updated)'
      })))
      setLoading(false)
    }, 1500)
  }

  return (
    <div className="max-w-6xl mx-auto p-4 lg:p-6">
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
          AI Style Recommendations
        </h1>
        <p className="text-gray-600">
          Upload your photo for personalized beauty recommendations powered by AI
        </p>
      </div>

      {/* Upload Section */}
      {!uploadedImage && (
        <div className="card text-center py-12 mb-8">
          <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Camera className="h-10 w-10 text-accent" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Get Your Personalized Style Analysis
          </h2>
          <p className="text-gray-600 mb-6 max-w-md mx-auto">
            Upload a clear photo of yourself and let our AI analyze your features to recommend the perfect styles and products for you.
          </p>
          
          <label className="btn-primary inline-flex items-center cursor-pointer">
            <Upload className="h-5 w-5 mr-2" />
            Upload Photo
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
          </label>
          
          <div className="mt-6 text-xs text-gray-500">
            Your photo is processed securely and never stored permanently
          </div>
        </div>
      )}

      {/* Analysis in Progress */}
      {uploadedImage && loading && !analysisComplete && (
        <div className="card text-center py-12 mb-8">
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 animate-spin">
            <Sparkles className="h-10 w-10 text-primary" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Analyzing Your Photo...
          </h2>
          <p className="text-gray-600">
            Our AI is studying your features to create personalized recommendations
          </p>
        </div>
      )}

      {/* Uploaded Image Preview */}
      {uploadedImage && (
        <div className="card mb-8">
          <div className="flex flex-col md:flex-row items-start space-y-4 md:space-y-0 md:space-x-6">
            <div className="w-full md:w-48 h-48 rounded-lg overflow-hidden bg-gray-100">
              <img
                src={uploadedImage}
                alt="Uploaded"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 mb-2">Your Photo</h3>
              <p className="text-gray-600 mb-4">
                {analysisComplete 
                  ? "Analysis complete! Here are your personalized recommendations:" 
                  : "Photo uploaded successfully. Analysis in progress..."
                }
              </p>
              {analysisComplete && (
                <button
                  onClick={generateNewRecommendations}
                  disabled={loading}
                  className="btn-accent flex items-center space-x-2 disabled:opacity-50"
                >
                  <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
                  <span>Generate New Ideas</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Style Recommendations */}
      {analysisComplete && recommendations.length > 0 && (
        <section className="mb-12">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Style Recommendations</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {recommendations.map((recommendation) => (
              <AIRecommendationCard
                key={recommendation.id}
                recommendation={recommendation}
              />
            ))}
          </div>
        </section>
      )}

      {/* Product Recommendations */}
      {analysisComplete && productRecommendations.length > 0 && (
        <section className="mb-12">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Recommended Products</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {productRecommendations.map((product) => (
              <AIRecommendationCard
                key={product.productId}
                recommendation={product}
                variant="product"
              />
            ))}
          </div>
        </section>
      )}

      {/* General Recommendations (no photo needed) */}
      {!uploadedImage && (
        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Trending Styles</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <AIRecommendationCard
              recommendation={{
                id: 'trend-1',
                title: 'Curtain Bangs Revival',
                description: 'The 70s-inspired curtain bangs are making a major comeback. Perfect for adding face-framing softness.',
                image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=300&fit=crop',
                matchPercentage: 85,
                tags: ['Trending', 'Face Framing', 'Versatile']
              }}
            />
            <AIRecommendationCard
              recommendation={{
                id: 'trend-2',
                title: 'Glass Skin Trend',
                description: 'Achieve that coveted glass skin look with the right skincare routine and dewy makeup techniques.',
                image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=400&h=300&fit=crop',
                matchPercentage: 90,
                tags: ['Skincare', 'Dewy Look', 'Korean Beauty']
              }}
            />
            <AIRecommendationCard
              recommendation={{
                id: 'trend-3',
                title: 'Lived-In Color',
                description: 'Low-maintenance hair color that grows out beautifully. Perfect for busy lifestyles.',
                image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=400&h=300&fit=crop',
                matchPercentage: 88,
                tags: ['Low Maintenance', 'Natural', 'Effortless']
              }}
            />
          </div>
        </section>
      )}
    </div>
  )
}

export default AIRecommendationsPage