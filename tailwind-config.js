tailwind.config = {
    theme: {
        extend: {
            fontFamily: {
                sans: ["Pretendard", "Inter", "system-ui", "Apple SD Gothic Neo", "Noto Sans KR", "sans-serif"],
            },
            colors: {
                brand: {
                    primary: "#e73736" /* 마젠타(근사치) */,
                    primary100: "#ffe5e5",
                    primary200: "#ffb8b8",
                    primary300: "#ff8a8a",
                    primary400: "#f45c5c",
                    primary500: "#e83535",
                    primary600: "#cc2d2d",
                    primary700: "#b02525",
                    primary800: "#941d1d",
                    primary900: "#781616",
                    accent: "#0F8F66" /* 기본 (base) */,
                    accent100: "#e6f5f0",
                    accent200: "#b3e1d0",
                    accent300: "#80ccb0",
                    accent400: "#4db790",
                    accent500: "#1aa270",
                    accent600: "#0f8f66", // base (지정값)
                    accent700: "#0c7453",
                    accent800: "#095940",
                    accent900: "#063e2d",
                    gray100: "#F8F9FA",
                    gray200: "#F1F3F5",
                    gray300: "#E9ECEF",
                    gray400: "#DEE2E6",
                    gray500: "#CED4DA",
                    gray600: "#ADB5BD",
                    gray700: "#868E96",
                    gray800: "#495057",
                    gray900: "#343A40",
                },
            },
            boxShadow: {
                soft: "0 10px 30px rgba(15, 23, 42, .06)",
            },
            borderRadius: {
                xl2: "20px",
            },
        },
    },
};
