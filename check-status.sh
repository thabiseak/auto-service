#!/bin/bash

echo "🔍 GearUp Application Status Check"
echo "===================================="
echo ""

# Check Frontend
echo "1️⃣ Frontend (React + Vite):"
if lsof -nP -i :5173 > /dev/null 2>&1; then
    echo "   ✅ Running on http://localhost:5173"
else
    echo "   ❌ NOT RUNNING"
    echo "   Fix: cd /Users/thabu/Desktop/GearUp/client && npm run dev"
fi
echo ""

# Check Backend  
echo "2️⃣ Backend (Express + Node.js):"
if lsof -nP -i :3000 > /dev/null 2>&1; then
    echo "   ✅ Running on http://localhost:3000"
else
    echo "   ❌ NOT RUNNING"
    echo "   Fix: cd /Users/thabu/Desktop/GearUp/server && node app.js"
fi
echo ""

# Check MongoDB Connection
echo "3️⃣ MongoDB Atlas Connection:"
if grep -q "Connected to MongoDB Atlas successfully" /tmp/gearup-server.log 2>/dev/null; then
    echo "   ✅ Connected to MongoDB Atlas"
    echo "   Database: gearup"
else
    echo "   ❌ NOT CONNECTED"
    echo "   Error: IP address not whitelisted in MongoDB Atlas"
    echo ""
    echo "   🔧 FIX THIS NOW:"
    echo "   1. Go to https://cloud.mongodb.com/"
    echo "   2. Navigate to: Network Access (Security section)"
    echo "   3. Click: Add IP Address"
    echo "   4. Choose: Allow Access from Anywhere (0.0.0.0/0)"
    echo "   5. Click: Confirm"
    echo "   6. Wait 1-2 minutes"
    echo "   7. Restart backend: cd /Users/thabu/Desktop/GearUp/server && pkill -f node && node app.js &"
fi
echo ""

# Test Admin Login
echo "4️⃣ Admin Login Test:"
RESPONSE=$(curl -s -X POST http://localhost:3000/api/admin/login \
  -H "Content-Type: application/json" \
  -d '{"identifier": "admin", "password": "Admin123!"}' 2>/dev/null)

if echo "$RESPONSE" | grep -q '"status":"SUCCESS"'; then
    echo "   ✅ Admin login working"
    echo "   Credentials: admin / Admin123!"
elif echo "$RESPONSE" | grep -q "buffering timed out"; then
    echo "   ❌ Login failing - MongoDB not connected"
    echo "   Must whitelist IP in MongoDB Atlas first"
elif echo "$RESPONSE" | grep -q "Invalid"; then
    echo "   ⚠️  Backend connected but wrong credentials"
else
    echo "   ❌ Backend not responding or error"
    echo "   Response: $RESPONSE"
fi
echo ""

echo "===================================="
echo "📊 Summary:"
echo ""
if grep -q "Connected to MongoDB Atlas successfully" /tmp/gearup-server.log 2>/dev/null; then
    echo "✅ All systems operational - You can use the app!"
    echo "   Open: http://localhost:5173"
    echo "   Admin: admin / Admin123!"
else
    echo "❌ ACTION REQUIRED: Add your IP to MongoDB Atlas Network Access"
    echo ""
    echo "Quick steps:"
    echo "1. Open https://cloud.mongodb.com/"
    echo "2. Go to Network Access → Add IP Address"
    echo "3. Select 'Allow Access from Anywhere'"
    echo "4. Wait 1-2 minutes, then restart backend"
    echo ""
    echo "Until this is done, login will NOT work."
fi
echo ""
