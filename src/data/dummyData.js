/**
 * Dummy data for the table — 40 employee records
 * with diverse column types for meaningful sorting and filtering demos.
 *
 * Columns: id, name, email, role, department, salary, joinDate, status
 */

const dummyData = [
    { id: 1, name: "Aarav Sharma", email: "aarav.sharma@example.com", role: "Frontend Developer", department: "Engineering", salary: 85000, joinDate: "2022-03-15", status: "Active" },
    { id: 2, name: "Priya Patel", email: "priya.patel@example.com", role: "UI/UX Designer", department: "Design", salary: 78000, joinDate: "2021-07-22", status: "Active" },
    { id: 3, name: "Rohan Mehta", email: "rohan.mehta@example.com", role: "Backend Developer", department: "Engineering", salary: 92000, joinDate: "2020-11-10", status: "Active" },
    { id: 4, name: "Sneha Gupta", email: "sneha.gupta@example.com", role: "Product Manager", department: "Product", salary: 105000, joinDate: "2019-05-01", status: "Active" },
    { id: 5, name: "Vikram Singh", email: "vikram.singh@example.com", role: "DevOps Engineer", department: "Engineering", salary: 95000, joinDate: "2021-01-18", status: "Active" },
    { id: 6, name: "Ananya Reddy", email: "ananya.reddy@example.com", role: "QA Engineer", department: "Quality", salary: 72000, joinDate: "2022-06-05", status: "Inactive" },
    { id: 7, name: "Karan Joshi", email: "karan.joshi@example.com", role: "Full Stack Developer", department: "Engineering", salary: 88000, joinDate: "2020-09-14", status: "Active" },
    { id: 8, name: "Meera Nair", email: "meera.nair@example.com", role: "Data Analyst", department: "Analytics", salary: 76000, joinDate: "2023-02-20", status: "Active" },
    { id: 9, name: "Arjun Kumar", email: "arjun.kumar@example.com", role: "Backend Developer", department: "Engineering", salary: 90000, joinDate: "2021-08-30", status: "Active" },
    { id: 10, name: "Divya Iyer", email: "divya.iyer@example.com", role: "HR Manager", department: "Human Resources", salary: 82000, joinDate: "2018-12-01", status: "Active" },
    { id: 11, name: "Rahul Verma", email: "rahul.verma@example.com", role: "Frontend Developer", department: "Engineering", salary: 83000, joinDate: "2022-04-11", status: "Active" },
    { id: 12, name: "Kavita Desai", email: "kavita.desai@example.com", role: "Marketing Lead", department: "Marketing", salary: 88000, joinDate: "2020-02-25", status: "Active" },
    { id: 13, name: "Nikhil Rao", email: "nikhil.rao@example.com", role: "Mobile Developer", department: "Engineering", salary: 87000, joinDate: "2021-10-15", status: "Inactive" },
    { id: 14, name: "Pooja Agarwal", email: "pooja.agarwal@example.com", role: "Content Writer", department: "Marketing", salary: 55000, joinDate: "2023-01-08", status: "Active" },
    { id: 15, name: "Siddharth Malhotra", email: "sid.malhotra@example.com", role: "Tech Lead", department: "Engineering", salary: 120000, joinDate: "2017-06-20", status: "Active" },
    { id: 16, name: "Ritu Saxena", email: "ritu.saxena@example.com", role: "UI/UX Designer", department: "Design", salary: 80000, joinDate: "2022-09-03", status: "Active" },
    { id: 17, name: "Aditya Chopra", email: "aditya.chopra@example.com", role: "DevOps Engineer", department: "Engineering", salary: 97000, joinDate: "2020-04-17", status: "Active" },
    { id: 18, name: "Neha Bhatt", email: "neha.bhatt@example.com", role: "Product Manager", department: "Product", salary: 102000, joinDate: "2019-11-28", status: "Inactive" },
    { id: 19, name: "Manish Tiwari", email: "manish.tiwari@example.com", role: "QA Engineer", department: "Quality", salary: 70000, joinDate: "2021-03-09", status: "Active" },
    { id: 20, name: "Swati Kapoor", email: "swati.kapoor@example.com", role: "Data Scientist", department: "Analytics", salary: 110000, joinDate: "2020-07-14", status: "Active" },
    { id: 21, name: "Deepak Pandey", email: "deepak.pandey@example.com", role: "Backend Developer", department: "Engineering", salary: 89000, joinDate: "2022-01-22", status: "Active" },
    { id: 22, name: "Ishita Roy", email: "ishita.roy@example.com", role: "HR Executive", department: "Human Resources", salary: 60000, joinDate: "2023-05-10", status: "Active" },
    { id: 23, name: "Gaurav Sinha", email: "gaurav.sinha@example.com", role: "Frontend Developer", department: "Engineering", salary: 86000, joinDate: "2021-06-18", status: "Active" },
    { id: 24, name: "Tanvi Shah", email: "tanvi.shah@example.com", role: "Graphic Designer", department: "Design", salary: 65000, joinDate: "2022-11-07", status: "Inactive" },
    { id: 25, name: "Amit Kulkarni", email: "amit.kulkarni@example.com", role: "Full Stack Developer", department: "Engineering", salary: 91000, joinDate: "2020-08-25", status: "Active" },
    { id: 26, name: "Shreya Mishra", email: "shreya.mishra@example.com", role: "Business Analyst", department: "Product", salary: 78000, joinDate: "2021-12-03", status: "Active" },
    { id: 27, name: "Rajesh Pillai", email: "rajesh.pillai@example.com", role: "System Administrator", department: "IT", salary: 75000, joinDate: "2019-09-16", status: "Active" },
    { id: 28, name: "Lata Menon", email: "lata.menon@example.com", role: "Technical Writer", department: "Engineering", salary: 62000, joinDate: "2022-07-29", status: "Active" },
    { id: 29, name: "Vishal Chauhan", email: "vishal.chauhan@example.com", role: "Mobile Developer", department: "Engineering", salary: 85000, joinDate: "2021-04-12", status: "Active" },
    { id: 30, name: "Nandini Das", email: "nandini.das@example.com", role: "Data Analyst", department: "Analytics", salary: 74000, joinDate: "2023-03-15", status: "Inactive" },
    { id: 31, name: "Suresh Banerjee", email: "suresh.banerjee@example.com", role: "Backend Developer", department: "Engineering", salary: 93000, joinDate: "2020-01-08", status: "Active" },
    { id: 32, name: "Pallavi Jain", email: "pallavi.jain@example.com", role: "Marketing Manager", department: "Marketing", salary: 95000, joinDate: "2018-10-22", status: "Active" },
    { id: 33, name: "Harish Nambiar", email: "harish.nambiar@example.com", role: "DevOps Engineer", department: "Engineering", salary: 98000, joinDate: "2021-09-05", status: "Active" },
    { id: 34, name: "Sowmya Krishnan", email: "sowmya.k@example.com", role: "UI/UX Designer", department: "Design", salary: 81000, joinDate: "2022-02-14", status: "Active" },
    { id: 35, name: "Prakash Hegde", email: "prakash.hegde@example.com", role: "QA Lead", department: "Quality", salary: 85000, joinDate: "2019-07-30", status: "Active" },
    { id: 36, name: "Anjali Mukherjee", email: "anjali.m@example.com", role: "Product Designer", department: "Design", salary: 84000, joinDate: "2020-12-18", status: "Inactive" },
    { id: 37, name: "Tarun Sethi", email: "tarun.sethi@example.com", role: "Frontend Developer", department: "Engineering", salary: 82000, joinDate: "2023-06-01", status: "Active" },
    { id: 38, name: "Jyoti Bose", email: "jyoti.bose@example.com", role: "Finance Analyst", department: "Finance", salary: 77000, joinDate: "2021-11-20", status: "Active" },
    { id: 39, name: "Manoj Shetty", email: "manoj.shetty@example.com", role: "Tech Lead", department: "Engineering", salary: 118000, joinDate: "2018-03-10", status: "Active" },
    { id: 40, name: "Rekha Venkatesh", email: "rekha.v@example.com", role: "HR Manager", department: "Human Resources", salary: 85000, joinDate: "2019-08-14", status: "Active" },
]

export default dummyData
