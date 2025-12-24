pipeline {
    agent any

    stages {
        stage('Auto Trigger Scripts') {
            steps {
                sh 'chmod +x ky.sh nhatky.sh'
                sh './ky.sh'
                sh './nhatky.sh'
            }
        }

        stage('Install Dependencies') {
            steps {
                echo "Installing NodeJS / PHP dependencies..."
                sh 'npm install || true'
                sh 'composer install || true'
            }
        }

        stage('Build Application') {
            steps {
                echo "Building NodeJS / PHP application..."
                sh 'npm run build || true'
                sh 'php build.php || true'
            }
        }

        stage('Test / Validate') {
            steps {
                echo "Running basic tests..."
                sh 'npm test || true'
            }
        }
    }

    post {
        success {
            echo "Build SUCCESS"
        }
        failure {
            echo "Build FAILED"
        }
    }
}
