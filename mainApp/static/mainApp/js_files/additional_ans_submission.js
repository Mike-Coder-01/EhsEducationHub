// Initialize quick stats with dynamic values
document.addEventListener('DOMContentLoaded', function() {
    // Load dynamic stats if available
    loadUserStats();
    
    // Set up modal triggers
    setupModalTriggers();
    
    // Initialize progress bar
    initializeProgressBar();
    
    // Set up load more buttons
    setupLoadMoreButtons();
    
    // Set up reply button listeners
    setupReplyButtonListeners();
});

function loadUserStats() {
    // You can make an AJAX call here to load actual user stats
    console.log('Loading user stats...');
}

function setupModalTriggers() {
    // Quick ask button
    const quickAskBtn = document.getElementById('quickAskBtn');
    const heroAskBtn = document.getElementById('heroAskBtn');
    const newQuestionBtn = document.getElementById('newQuestionBtn');
    
    const askQuestionModal = document.getElementById('askQuestionModal');
    const closeAskModal = document.getElementById('closeAskModal');
    const cancelQuestionBtn = document.getElementById('cancelQuestionBtn');
    
    function openAskModal() {
        if (askQuestionModal) {
            askQuestionModal.style.display = 'block';
        }
    }
    
    function closeAskModalFunc() {
        if (askQuestionModal) {
            askQuestionModal.style.display = 'none';
        }
    }
    
    if (quickAskBtn) quickAskBtn.addEventListener('click', openAskModal);
    if (heroAskBtn) heroAskBtn.addEventListener('click', openAskModal);
    if (newQuestionBtn) newQuestionBtn.addEventListener('click', openAskModal);
    if (closeAskModal) closeAskModal.addEventListener('click', closeAskModalFunc);
    if (cancelQuestionBtn) cancelQuestionBtn.addEventListener('click', closeAskModalFunc);
    
    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === askQuestionModal) {
            closeAskModalFunc();
        }
    });
}

function initializeProgressBar() {
    const progressBar = document.getElementById('levelProgress');
    if (progressBar) {
        // Calculate progress based on user activity
        progressBar.style.width = '65%';
    }
}

function setupLoadMoreButtons() {
    // Add event listeners to load more buttons
    document.querySelectorAll('.load-more-answers').forEach(button => {
        button.addEventListener('click', function() {
            const questionId = this.dataset.questionId;
            loadMoreAnswers(questionId, this);
        });
    });
}

function setupReplyButtonListeners() {
    // Add event listeners to nested reply submit buttons
    document.querySelectorAll('.nested-reply-form .btn-primary').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const replyForm = this.closest('.nested-reply-form');
            const textarea = replyForm.querySelector('textarea');
            const csrfToken = document.querySelector('[name=csrfmiddlewaretoken]').value;
            const questionId = textarea.dataset.questionId;
            const parentId = textarea.dataset.answerId || replyForm.querySelector('[name="parent_id"]')?.value;
            
            if (!textarea) {
                console.error('Textarea not found');
                return;
            }
            
            const reply = textarea.value.trim();
            
            if (!reply) {
                alert('Please write your reply before submitting.');
                return;
            }
            
            if (!questionId) {
                console.error('Question ID not found');
                return;
            }
            
            // Submit the reply
            const formData = new FormData();
            formData.append('reply', reply);
            formData.append('question', questionId);
            formData.append('csrfmiddlewaretoken', csrfToken);
            
            if (parentId) {
                formData.append('parent_id', parentId);
            }
            
            fetch('/reply_qn/', {
                method: 'POST',
                headers: {
                    'X-CSRFToken': csrfToken
                },
                body: formData
            })
            .then(res => res.json())
            .then(data => {
                console.log('Success:', data);
                if (data.success) {
                    textarea.value = '';
                    toggleReplyForm(replyForm.id);
                    // Reload to show new reply
                    setTimeout(() => {
                        window.location.reload();
                    }, 500);
                } else {
                    alert(data.message || 'Error submitting reply.');
                }
            })
            .catch(err => {
                console.error('Error:', err);
                alert('An error occurred. Please try again.');
            });
        });
    });
}

// Global function for reply submission
window.submitReply = function(questionId) {
    const textarea = document.querySelector(`#replyForm${questionId} .reply-textarea`);
    const reply = textarea.value.trim();
    const csrfToken = document.querySelector(`#replyForm${questionId} [name=csrfmiddlewaretoken]`).value;
    
    if (!reply) {
        alert('Please write your answer before submitting.');
        return;
    }
    
    const formData = new FormData();
    formData.append('reply', reply);
    formData.append('question', questionId);
    formData.append('csrfmiddlewaretoken', csrfToken);
    
    // FIXED: Use the correct URL '/reply_qn/' instead of '/reply-question/'
    fetch('/reply_qn/', {
        method: 'POST',
        headers: {
            'X-CSRFToken': csrfToken
        },
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            textarea.value = '';
            toggleReplyForm(`replyForm${questionId}`);
            // Reload to show new answer
            setTimeout(() => {
                location.reload();
            }, 500);
        } else {
            alert(data.message || 'Error submitting answer.');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert('An error occurred. Please try again.');
    });
};

// Global function to toggle reply forms
window.toggleReplyForm = function(formId) {
    const form = document.getElementById(formId);
    if (form) {
        form.style.display = form.style.display === 'none' ? 'block' : 'none';
        if (form.style.display === 'block') {
            const textarea = form.querySelector('textarea');
            if (textarea) textarea.focus();
        }
    }
};

// Load more answers function
window.loadMoreAnswers = function(questionId, buttonElement) {
    const answersSection = document.getElementById(`answers-${questionId}`);
    const answerItems = answersSection.querySelectorAll('.answer-item').length;
    
    fetch(`/load-more-answers/?question=${questionId}&offset=${answerItems}`)
    .then(response => response.json())
    .then(data => {
        if (data.success && data.html) {
            // Insert new answers
            const tempDiv = document.createElement('div');
            tempDiv.innerHTML = data.html;
            
            // Insert each new answer before the load more button container
            const loadMoreContainer = buttonElement.parentElement;
            tempDiv.querySelectorAll('.answer-item').forEach(answer => {
                answersSection.insertBefore(answer, loadMoreContainer);
            });
            
            // Hide button if no more answers
            if (!data.has_more) {
                loadMoreContainer.style.display = 'none';
            }
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert('Error loading more answers. Please try again.');
    });
};