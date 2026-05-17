document.addEventListener('DOMContentLoaded', function() {
    const submitBtn = document.getElementById('submit-btn');
    const inputSection = document.getElementById('input-section');
    const progressSection = document.getElementById('progress-section');
    const reportSection = document.getElementById('report-section');

    submitBtn.addEventListener('click', function() {
        // Change button state
        submitBtn.disabled = true;
        const btnText = submitBtn.querySelector('.btn-text');
        if (btnText) {
            btnText.textContent = '分析処理を実行中...';
        }
        submitBtn.style.opacity = '0.7';
        submitBtn.style.cursor = 'not-allowed';

        // Show progress section
        progressSection.classList.remove('hidden');

        // Scroll to progress
        progressSection.scrollIntoView({ behavior: 'smooth', block: 'start' });

        const steps = [
            'step-1',
            'step-2',
            'step-3',
            'step-4',
            'step-5',
            'step-6'
        ];

        let currentStepIndex = 0;

        function processNextStep() {
            if (currentStepIndex > 0) {
                // Mark previous as completed
                const prevLi = document.getElementById(steps[currentStepIndex - 1]);
                if (prevLi) {
                    prevLi.classList.remove('active');
                    prevLi.classList.add('completed');
                }
            }

            if (currentStepIndex < steps.length) {
                // Mark current as active
                const currLi = document.getElementById(steps[currentStepIndex]);
                if (currLi) {
                    currLi.classList.add('active');
                }
                
                // Delay to simulate processing (800ms to 1500ms)
                const delay = Math.floor(Math.random() * 700) + 800;
                currentStepIndex++;
                setTimeout(processNextStep, delay);
            } else {
                // All steps completed, show report
                setTimeout(showReport, 600);
            }
        }

        function showReport() {
            // Hide progress
            progressSection.classList.add('hidden');
            
            // Show report
            reportSection.classList.remove('hidden');
            
            // Scroll to report slightly delayed for smooth transition
            setTimeout(() => {
                reportSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 100);
            
            // Reset button in case user scrolls up
            submitBtn.disabled = false;
            if (btnText) {
                btnText.textContent = '要約レポートを作成する';
            }
            submitBtn.style.opacity = '1';
            submitBtn.style.cursor = 'pointer';
        }

        // Start processing chain
        setTimeout(processNextStep, 400);
    });
});
