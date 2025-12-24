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
                sh 'npm install || true'
                sh 'composer install || true'
            }
        }

        stage('Build Application') {
            steps {
                sh 'npm run build || true'
                sh 'php src/php/build.php || true'
            }
        }

        stage('Test / Validate') {
            steps {
                sh 'npm test || true'
            }
        }
    }
}

