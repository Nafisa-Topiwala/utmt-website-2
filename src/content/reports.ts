export type ReportCategory = {
  label: string;
  href: string;
  external?: boolean;
};

export type ReportDocument = {
  title: string;
  href: string;
};

export const reportCategories: ReportCategory[] = [
  {
    label: "Registrations",
    href: "/reports/registrations",
  },
  {
    label: "FCRA Reports",
    href: "/reports/fcra-reports",
  },
  {
    label: "Annual Reports",
    href: "/reports/annual-reports",
  },
];

export const annualReportsContent = {
  eyebrow: "Reports & Resources",
  title: "Annual Reports",
  intro:
    "Explore our annual reports to learn more about our work, progress and impact across rural communities.",
  activeCategory: "Annual Reports",
  items: [
    {
      title: "UTMTS Annual Report 2024–25",
      href: "https://www.utmtsociety.org/wp-content/uploads/2026/07/Annual-Report_202425.pdf",
    },
    {
      title: "UTMTS Annual Report 2023–24",
      href: "https://www.utmtsociety.org/wp-content/uploads/2026/01/Annual-Report-2023-24_compressed.pdf",
    },
    {
      title: "UTMTS Annual Report 2022–23",
      href: "https://www.utmtsociety.org/wp-content/uploads/2025/11/14Annual-Report-2022-23.pdf",
    },
    {
      title: "UTMTS Annual Report 2021–22",
      href: "https://www.utmtsociety.org/wp-content/uploads/2024/01/Annual-Report-21-22.pdf",
    },
    {
      title: "UTMTS Annual Report 2020–21",
      href: "https://www.utmtsociety.org/wp-content/uploads/2022/12/UTMT-Society-Annual-Report-2020-21.pdf",
    },
    {
      title: "UTMTS Annual Report 2019–20",
      href: "https://www.utmtsociety.org/wp-content/uploads/2021/03/UTMT-Society_Annual-Report-2019-20.pdf",
    },
    {
      title: "UTMTS Annual Report 2018–19",
      href: "https://www.utmtsociety.org/wp-content/uploads/2020/05/UTMT-Society-2018-19-07.05.2020.pdf",
    },
    {
      title: "UTMTS Annual Report 2017–18",
      href: "https://www.utmtsociety.org/wp-content/uploads/2019/07/UTMTS-Annual-Report-2017-18.pdf",
    },
    {
      title: "UTMTS Annual Report 2016–17",
      href: "https://www.utmtsociety.org/wp-content/uploads/2019/07/UTMT-Annual-Report-2016-17.pdf",
    },
    {
      title: "UTMTS Annual Report 2015–16",
      href: "https://www.utmtsociety.org/wp-content/uploads/2019/07/UTMT-Annual-Report-2015-16.pdf",
    },
    {
      title: "UTMTS Annual Report 2014–15",
      href: "https://www.utmtsociety.org/wp-content/uploads/2019/07/UTMT-Annual-Report-2014-15.pdf",
    },
  ] satisfies ReportDocument[],
};

export const fcraReportsContent = {
  eyebrow: "Reports & Resources",
  title: "FCRA Reports",
  intro: "Access UTMT Society’s FCRA audited reports and quarterly submissions below.",
  activeCategory: "FCRA Reports",
  items: [
    {
      title: "24-25 – Final FCRA Audited Report",
      href: "https://www.utmtsociety.org/wp-content/uploads/2026/06/24-25-Final-FCRA-Audited-Report.pdf",
    },
    {
      title: "23-24 – Final FCRA Audited Report",
      href: "https://www.utmtsociety.org/wp-content/uploads/2026/06/23-24-Final-FCRA-Audited-Report.pdf",
    },
    {
      title: "22-23 – Final FCRA Audited Report",
      href: "https://www.utmtsociety.org/wp-content/uploads/2024/03/FCRA-Audited-Report-2022-23.pdf",
    },
    {
      title: "22-23 – Q4 – Final Submit",
      href: "https://www.utmtsociety.org/wp-content/uploads/2024/03/Q4-FCRA-Final-Submit_FY-22-23_UTMT-Society.pdf",
    },
    {
      title: "22-23 – Q3 – Final Submit",
      href: "https://www.utmtsociety.org/wp-content/uploads/2024/03/Q3-FCRA-Final-Submit_FY-22-23_UTMT-Society.pdf",
    },
    {
      title: "22-23 – Q2 – Final Submit",
      href: "https://www.utmtsociety.org/wp-content/uploads/2024/03/Q2-FCRA-Final-Submit_FY-22-23_UTMT-Society.pdf",
    },
    {
      title: "22-23 – Q1 – Final Submit",
      href: "https://www.utmtsociety.org/wp-content/uploads/2024/03/Q1-FCRA-Final-Submit_FY-22-23_UTMT-Society.pdf",
    },
    {
      title: "21-22 – Final FCRA Audited Report",
      href: "https://www.utmtsociety.org/wp-content/uploads/2024/03/FCRA-Audited-Report-2021-22.pdf",
    },
    {
      title: "21-22 – Q4 – Final Submit",
      href: "https://www.utmtsociety.org/wp-content/uploads/2024/03/Q4-FCRA-Final-Submit_FY-21-22_UTMT-Society.pdf",
    },
    {
      title: "21-22 – Q3 – Final Submit",
      href: "https://www.utmtsociety.org/wp-content/uploads/2024/03/Q3-FCRA-Final-Submit_FY-21-22_UTMT-Society.pdf",
    },
    {
      title: "21-22 – Q2 – Final Submit",
      href: "https://www.utmtsociety.org/wp-content/uploads/2021/10/Q2-FCRA-Final-Submit-FY-21-22-UTMT-Society.pdf",
    },
    {
      title: "21-22 – Q1 – Final Submit",
      href: "https://www.utmtsociety.org/wp-content/uploads/2021/10/Q1-FCRA-Final-Submit-FY-21-22-UTMT-Society.pdf",
    },
    {
      title: "20-21 – Q4 – Final Submit",
      href: "https://www.utmtsociety.org/wp-content/uploads/2021/10/Q4-FCRA-Final-Submit-FY-20-21-UTMT-Society.pdf",
    },
    {
      title: "20-21 – Q3 – Final Submit",
      href: "https://www.utmtsociety.org/wp-content/uploads/2021/01/20-21-Q3-Final-Submit.pdf",
    },
    {
      title: "20-21 – Q2 – Final Submit",
      href: "https://www.utmtsociety.org/wp-content/uploads/2020/10/20-21-Q2-Final-Submit.pdf",
    },
    {
      title: "20-21 – Q1 – Final Submit",
      href: "https://www.utmtsociety.org/wp-content/uploads/2020/07/20-21-Q1-Final-Submit.pdf",
    },
    {
      title: "19-20 – Q4 – Final Submit",
      href: "https://www.utmtsociety.org/wp-content/uploads/2020/05/19-20-Q4-Final-Submit.pdf",
    },
    {
      title: "19-20 – Q3 – Final Submit",
      href: "https://www.utmtsociety.org/wp-content/uploads/2020/04/19-20-Q3-Final-Submit.pdf",
    },
    {
      title: "19-20 – Q2 – Final Submit",
      href: "https://www.utmtsociety.org/wp-content/uploads/2020/04/19-20-Q2-Final-Submit.pdf",
    },
    {
      title: "19-20 – Q1 – Final Submit",
      href: "https://www.utmtsociety.org/wp-content/uploads/2020/04/19-20-Q1-Final-Submit.pdf",
    },
    {
      title: "FCRA Audit Report 18-19",
      href: "https://www.utmtsociety.org/wp-content/uploads/2020/04/FCRA-Audit-Report-18-19.pdf",
    },
    {
      title: "18-19 – Q4 – Final Submit",
      href: "https://www.utmtsociety.org/wp-content/uploads/2019/07/18-19-Q4-Final-Submit.pdf",
    },
    {
      title: "18-19 – Q3 – Final Submit",
      href: "https://www.utmtsociety.org/wp-content/uploads/2019/07/18-19-Q3-Final-Submit.pdf",
    },
    {
      title: "18-19 – Q2 – Final Submit",
      href: "https://www.utmtsociety.org/wp-content/uploads/2019/07/18-19-Q2-Final-Submit.pdf",
    },
    {
      title: "18-19 – Q1 – Final Submit",
      href: "https://www.utmtsociety.org/wp-content/uploads/2019/07/18-19-Q1-Final-Submit.pdf",
    },
    {
      title: "FCRA Audit Report 17-18",
      href: "https://www.utmtsociety.org/wp-content/uploads/2019/07/FCRA-Audit-Report-17-18.pdf",
    },
    {
      title: "17-18 – Q4 – Final Submit",
      href: "https://www.utmtsociety.org/wp-content/uploads/2019/07/17-18-Q4-Final-Submit.pdf",
    },
    {
      title: "17-18 – Q3 – Final Submit",
      href: "https://www.utmtsociety.org/wp-content/uploads/2019/07/UTMT-Annual-Report-2015-16.pdf",
    },
    {
      title: "17-18 – Q2 – Final Submit",
      href: "https://www.utmtsociety.org/wp-content/uploads/2019/07/17-18-Q2-Final-Submit.pdf",
    },
  ] satisfies ReportDocument[],
};

export const registrationsContent = {
  eyebrow: "Reports & Resources",
  title: "Registrations",
  intro:
    "Access UTMT Society’s official registration certificates and statutory documents below.",
  activeCategory: "Registrations",
  items: [
    {
      title: "FCRA Registration-Certificate",
      href: "http://vinayak.me/ngo/wp-content/uploads/2019/07/FCRA-Registration-Certificate.pdf",
    },
    {
      title: "Public Trust Act 1950 (BMC)",
      href: "http://vinayak.me/ngo/wp-content/uploads/2019/07/Public-Trust-Act-1950-BMC.pdf",
    },
    {
      title: "Society Registration Act 1860",
      href: "http://vinayak.me/ngo/wp-content/uploads/2019/07/Society-Registration-Act-1860.pdf",
    },
  ] satisfies ReportDocument[],
};
