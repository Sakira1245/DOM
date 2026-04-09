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

const interviewBtn = document.getElementById('interview-btn');
const allBtn = document.getElementById('all-btn');
const rejectBtn = document.getElementById('reject-btn');
const jobs = document.getElementsByClassName('job');
let activeTab = 'all';

function interviewStatus() {
    activeTab = 'interview';
    interviewBtn.classList.add('all');
    allBtn.classList.add('transparent');
    rejectBtn.classList.remove('all');

    // hide jobs
    for (let i = 0; i < jobs.length; i++) {
        jobs[i].style.display = 'none';

    }

    // show only interview jobs
    for (let i = 0; i < jobs.length; i++) {
        const status = jobs[i].querySelector('.no-btn').innerText;
        if (status === 'INTERVIEW') {
            jobs[i].style.display = 'block';
        }
    }

}

function rejectStatus() {
    activeTab = 'rejected';
    interviewBtn.classList.remove('all');
    allBtn.classList.add('transparent');
    rejectBtn.classList.add('all');

    // hide jobs
    for (let i = 0; i < jobs.length; i++) {
        jobs[i].style.display = 'none';

    }

    // show only interview jobs
    for (let i = 0; i < jobs.length; i++) {
        const status = jobs[i].querySelector('.no-btn').innerText;
        if (status === 'REJECTED') {
            jobs[i].style.display = 'block';
        }
    }
}

function allStatus() {
    rejectBtn.classList.remove('all');
    interviewBtn.classList.remove('all');
    allBtn.classList.remove('transparent');
    for (let i = 0; i < jobs.length; i++) {
        jobs[i].style.display = 'block';
    }
}

// interview count
let interviewCount = 0;

function setInterview(btn) {
    const card = btn.closest("div").previousElementSibling.previousElementSibling;
    // status interview-> do nothing
    if (card.innerText === "INTERVIEW") return;
    // status if reject
    if (card.innerText === "REJECTED") {
        rejectCount--;
        document.getElementById('rejected-count').innerText = rejectCount;
    }

    card.innerText = "INTERVIEW";
    card.style.backgroundColor = "#D5FFDF";
    card.style.color = "#10B981";

    interviewCount++;
    document.getElementById('interview-count').innerText = interviewCount;
    if (activeTab === 'rejected') {
        rejectStatus();
    }
}

// reject count
let rejectCount = 0;

function setReject(btn) {
    const card = btn.closest("div").previousElementSibling.previousElementSibling;
    // status reject -> do nothing
    if (card.innerText === "REJECTED") return;
    // status interview -> 
    if (card.innerText === "INTERVIEW") {
        interviewCount--;
        document.getElementById('interview-count').innerText = interviewCount;
    }
    card.innerText = "REJECTED";
    card.style.backgroundColor = "#FCBFBF";
    card.style.color = "#EF4444";

    rejectCount++;
    document.getElementById('rejected-count').innerText = rejectCount;
    if (activeTab === 'interview') {
        interviewStatus();
    }
}