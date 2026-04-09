// delete button functionality
function deleteJob(btn) {

    // get the job first
    const job = btn.closest('.job');
    const statusBtn = job.querySelector('.no-btn');

    // update interview count 
    if (statusBtn.innerText === 'INTERVIEW') {
        interviewCount--;
        document.getElementById('interview-count').innerText = interviewCount;
    }

    // update reject count 
    if (statusBtn.innerText === 'REJECTED') {
        rejectCount--;
        document.getElementById('rejected-count').innerText = rejectCount;
    }

    // remove job
    job.remove();

    // update total job count
    let total = document.querySelectorAll('.job').length;
    document.getElementById('total-count').innerText = total;
    // document.getElementById('job-count').innerText = total;

    const jobsContainer = document.getElementById('jobs-container');
    const noJobs = document.getElementById('no-job');

    // if there is no job then show no-jobs section
    if (total === 0) {
        noJobs.classList.remove('hidden');
        jobsContainer.classList.add('hidden');
    }

    // else hides the no-jobs section
    else {
        noJobs.classList.add('hidden');
        jobsContainer.classList.remove('hidden');
    }
}