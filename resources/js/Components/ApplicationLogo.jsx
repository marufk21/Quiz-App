export default function ApplicationLogo(props) {
    return (
        <svg
            {...props}
            viewBox="0 0 200 200"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            {/* Outer circle */}
            <circle
                cx="100"
                cy="100"
                r="96"
                stroke="currentColor"
                strokeWidth="8"
                fill="none"
            />
            {/* Question mark styled as a quiz icon */}
            <path
                d="M85 75C85 66.7157 91.7157 60 100 60C108.284 60 115 66.7157 115 75C115 79.2649 112.896 83.0463 109.68 85.5043L110 86L95 107V115"
                stroke="currentColor"
                strokeWidth="8"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
            />
            {/* Dot below question mark */}
            <circle cx="100" cy="136" r="6" fill="currentColor" />
        </svg>
    );
}
