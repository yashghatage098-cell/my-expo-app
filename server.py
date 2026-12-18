from http.server import BaseHTTPRequestHandler, HTTPServer
import json
import random

class SignalHandler(BaseHTTPRequestHandler):
    def do_GET(self):
        if self.path == '/signal':
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            
            current_price = round(6165.00 + random.uniform(-5.5, 5.5), 2)
            signal_choice = random.choice(["UP", "DOWN", "WAIT"])
            confidence = f"{random.randint(76, 89)}%" if signal_choice != "WAIT" else "0%"
            
            data = {
                "asset": "ASIA_X",
                "price": current_price,
                "signal": signal_choice,
                "confidence": confidence,
                "expiry": "1 Min"
            }
            self.wfile.write(json.dumps(data).encode('utf-8'))
        else:
            self.send_response(404)
            self.end_headers()

print("Signal Server Started on http://127.0.0.1:8000/signal")
HTTPServer(('0.0.0.0', 8000), SignalHandler).serve_forever()
