
- Introduction to k6
	- What is k6
	- Key features
	- Users of k6
- Installation
	- 
- Running first script

# Introduction

## What is k6?

- Is an open-source load testing load testing tool which is written in go.
- Load testing is a type of non-functional testing, which checks the applications performance under specific load and conditions it involves simulating multiple users accessing your web application at the same time, or you can also say sending the request to the server at the same time.

# Key features

- Testing capabilities
- Cloud execution support
- API & Browser Testing (K6 Browser)
- Record Test
	- Chrome extension
	- Firefox extension
- Extensibility in k6 using xk6

- Metrics and results
	- Output the test results
		- Graphana
		- CSV
		- JSON Files
		- In Flux DB

- Supports command-line execution and CI/CD integration (Github Actions)
- Community & support
- Test are written in Javascript ES2015/ES6

- You can run high load tests, spike test, stress tests and soak tests.

## Users of K6

- Developers
- SDETS/QA
- SRE's

# Installing K6

Link to see documentation:

- https://grafana.com/docs/k6/latest/set-up/install-k6/

Command to see the k6 version installed:

```
k6 --version
```

# Running our First k6 Test

This is a simple testing code:

```
import http from 'k6/http';

export default function(){
	http.get("https://test.ke.io")
}
```

Command to run the test:

```
k6 run test.js
```

**Command that indicates how many users and the number of iterations will be executed in the test:**

```
k6 run --vus 15 --iterations 20 test.js
```

This Script indicates the users and iterations, so don't have to write this parameters within the command-lines:

```
import http from 'k6/http';

export const options={
	vus: 10,
	iterations: 20
}

export default function(){
	http.get("https://test.ke.io")
}
```

























































