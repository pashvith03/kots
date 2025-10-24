# 1. Use an official Python image as the base
FROM python:3.10-slim

# 2. Set environment variables
ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1

# 3. Set the working directory inside the container
WORKDIR /app

# 4. Copy only requirements first (for better caching)
COPY requirements.txt .

# 5. Install dependencies
RUN pip install --upgrade pip && pip install -r requirements.txt

# 6. Copy the rest of the backend code
COPY . .

# 7. Expose the port your Flask app runs on (default is 5000)
EXPOSE 5000

# 8. Command to run your Flask app
# (Change 'app.py' or 'wsgi.py' to your main file name)
CMD ["python", "main.py"]