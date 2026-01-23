const setEmailTemplate = (otp) => {
    return `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Your OTP Code</title>
    <style>
        body {
            margin: 0;
            padding: 0;
            background-color: #f4f6f8;
            font-family: Arial, Helvetica, sans-serif;
        }
        .container {
            max-width: 500px;
            margin: 40px auto;
            background: #ffffff;
            border-radius: 8px;
            overflow: hidden;
            box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        }
        .header {
            background-color: #ff6b6b;
            color: #ffffff;
            padding: 20px;
            text-align: center;
        }
        .content {
            padding: 30px;
            text-align: center;
        }
        .otp-box {
            font-size: 32px;
            letter-spacing: 8px;
            font-weight: bold;
            color: #ff6b6b;
            background: #f1f5f9;
            padding: 15px 20px;
            display: inline-block;
            border-radius: 6px;
            margin: 20px 0;
        }
        .footer {
            font-size: 12px;
            color: #6b7280;
            padding: 20px;
            text-align: center;
            background: #f9fafb;
        }
    </style>
</head>

<body>
    <div class="container">
        <div class="header">
            <h2>OTP Verification</h2>
        </div>

        <div class="content">
            <p>Hello 👋</p>
            <p>Use the OTP below to verify your email address.</p>

            <div class="otp-box">${otp}</div>

            <p>This OTP is valid for <strong>10 minutes</strong>.</p>
            <p>If you didn’t request this, please ignore this email.</p>
        </div>

        <div class="footer">
            <p>© ${new Date().getFullYear()} Your App Name</p>
        </div>
    </div>
</body>
</html>
`;
};

module.exports = setEmailTemplate;
