import React from "react";

export default function App() {
  const htmlContent = `
    <html>
      <head>
        <title>Example</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            background-color: #2E3440;
            padding: 120px 24px;
            margin: 0;
          }
          h1 {
            color: #fff;
            font-size: 60px;
          }
          p {
            color: #8f8f8f;
            font-size: 36px;
          }
          button {
            font-size: 36px;
            padding: 10px 20px;
            cursor: pointer;
            margin-top: 20px;
          }
        </style>
      </head>
      <body>
        <h1>Hello</h1>
        <p>This is inline HTML content displayed in a WebView.</p>
        <button id="myButton">Click me!</button>
        <script>
          document.getElementById('myButton').addEventListener('click', function() {
            alert('Button clicked!');
          });
        </script>
      </body>
    </html>
  `;

  return (
    <div style={{ flex: 1, height: '100vh', width: '100%' }}>
      <iframe
        srcDoc={htmlContent}
        style={{ width: '100%', height: '100%', border: 'none' }}
        title="WebView Content"
      />
    </div>
  );
}
