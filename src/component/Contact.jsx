import React from 'react';
import ublock from '../assets/ublock.jpeg'; // Adjust path if needed

const Contact = () => {
    const styles = {
        banner: {
            position: 'relative',
            width: '100%',
            height: '300px',
            overflow: 'hidden',
            marginBottom: '2rem',
        },
        image: {
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'brightness(0.6)',
        },
        overlayText: {
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            color: 'white',
            textAlign: 'center',
            zIndex: 2,
        },
        heading: {
            fontSize: '3rem',
            margin: 0,
        },
        subheading: {
            fontSize: '1.2rem',
            marginTop: '0.5rem',
        },
        infoSection: {
            padding: '20px',
            fontFamily: 'sans-serif',
            lineHeight: 1.6,
        },
        link: {
            color: '#0077cc',
            textDecoration: 'none',
        }
    };

    return (
        <div>
            {/* Banner with overlay text */}
            <div style={styles.banner}>
                <img src={ublock} alt="Vignan University" style={styles.image} />
                <div style={styles.overlayText}>
                    <h1 style={styles.heading}>Contact Us</h1>
                    <p style={styles.subheading}>
                        We're here to help you get in touch with Vignan's Foundation for Science, Technology & Research
                    </p>
                </div>
            </div>

            {/* Contact details */}
            <div style={styles.infoSection}>
                <h2>Vignan University Contact Information</h2>
                <p>For any inquiries, feel free to reach out to us:</p>

                <h3>📍 Address</h3>
                <p>Vignan's Foundation for Science, Technology & Research (Deemed to be University)</p>
                <p>Vadlamudi, Guntur District</p>
                <p>Andhra Pradesh – 522213, India</p>

                <h3>📞 Phone Numbers</h3>
                <p><strong>General Enquiries:</strong> +91-863-2344700 / 701</p>
                <p><strong>Admissions:</strong> +91-863-2344777, 7799 427 427</p>
                

                <h3>📧 Email</h3>
                <p><a href="mailto:info@vignan.ac.in" style={styles.link}>info@vignan.ac.in</a></p>

                <h3>🌐 Website</h3>
                <p><a href="https://vignan.ac.in" target="_blank" rel="noopener noreferrer" style={styles.link}>https://vignan.ac.in</a></p>
            </div>
        </div>
    );
};

export default Contact;
