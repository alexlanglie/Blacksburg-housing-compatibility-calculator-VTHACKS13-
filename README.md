# Blacksburg Apartment Matcher

A modern web application that helps users find their perfect apartment match in Blacksburg, Virginia by analyzing their profile and lifestyle preferences through an AI-powered compatibility system.

## Features

### 🏠 **User Profile Creation**
- Personal information collection (name, email, age, occupation)
- Budget range selection
- Roommate preferences
- Lease length preferences

### 📋 **Lifestyle Compatibility Survey**
- Campus proximity importance
- Transportation preferences
- Parking requirements
- Noise tolerance levels
- Amenities importance
- Pet-friendliness needs
- Social atmosphere preferences
- Downtown proximity preferences

### 🤖 **AI-Powered Matching Algorithm**
- Weighted scoring system based on user preferences
- Multi-factor compatibility analysis
- Real-time calculation of match percentages
- Detailed reasoning for each recommendation

### 📊 **Comprehensive Results**
- Compatibility scores with color-coded indicators
- Detailed apartment information
- Match reasoning explanations
- Star ratings for various features
- Responsive design for all devices

## Apartment Database

The application includes a curated database of popular apartments in Blacksburg, Virginia:

1. **The Edge at Blacksburg** - Modern student housing near campus
2. **Terrace View Apartments** - Downtown location with great walkability
3. **Maple Ridge Apartments** - Quiet residential area, budget-friendly
4. **University Commons** - Graduate student and professional friendly
5. **Foxridge Apartments** - Well-balanced location and amenities
6. **The Retreat at Blacksburg** - Luxury student housing with premium amenities

Each apartment includes:
- Location and pricing information
- Distance to Virginia Tech campus
- Transportation access ratings
- Parking availability
- Noise level assessments
- Amenities ratings
- Pet-friendliness scores
- Social atmosphere ratings
- Distance to downtown Blacksburg

## Compatibility Algorithm

The AI matching system uses a weighted scoring approach:

- **Budget Compatibility (30%)** - Ensures apartments fit within user's budget range
- **Campus Proximity (25%)** - Matches distance preferences to Virginia Tech
- **Transportation (15%)** - Evaluates public transit access
- **Parking (15%)** - Assesses parking availability needs
- **Noise Level (10%)** - Matches noise tolerance preferences
- **Amenities (10%)** - Evaluates modern facility importance
- **Pet-Friendliness (5%)** - Considers pet accommodation needs
- **Social Atmosphere (5%)** - Matches community preferences
- **Downtown Proximity (5%)** - Evaluates downtown access needs

## Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Styling**: Modern CSS with Flexbox/Grid, custom animations
- **Icons**: Font Awesome 6.0
- **Fonts**: Google Fonts (Inter)
- **Storage**: LocalStorage for data persistence
- **Responsive Design**: Mobile-first approach

## Getting Started

1. **Clone or download** the project files
2. **Open** `index.html` in a modern web browser
3. **Create your profile** with personal information and preferences
4. **Complete the survey** to define your lifestyle preferences
5. **View your matches** with detailed compatibility scores and reasoning

## File Structure

```
blacksburg-apartment-matcher/
├── index.html          # Main HTML file
├── styles.css          # CSS styling and responsive design
├── script.js           # JavaScript functionality and data
└── README.md           # Project documentation
```

## Features in Detail

### Responsive Design
- Mobile-first approach
- Tablet and desktop optimizations
- Touch-friendly interface elements
- Adaptive layouts for all screen sizes

### User Experience
- Smooth tab navigation
- Form validation and error handling
- Success notifications
- Data persistence across sessions
- Intuitive progress flow

### Data Management
- LocalStorage for profile and survey data
- Automatic form population from saved data
- Session continuity across browser refreshes

## Customization

The application is designed to be easily customizable:

- **Add new apartments**: Modify the `apartments` array in `script.js`
- **Adjust scoring weights**: Update the weight values in the compatibility algorithm
- **Modify survey questions**: Add or remove questions in the HTML and update the algorithm
- **Change styling**: Customize colors, fonts, and layouts in `styles.css`

## Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Future Enhancements

Potential improvements for future versions:
- Integration with real apartment listing APIs
- User reviews and ratings system
- Advanced filtering options
- Map integration showing apartment locations
- Email notifications for new matches
- Social features for roommate matching

## License

This project is open source and available under the MIT License.

---

**Built with ❤️ for the Blacksburg community**
