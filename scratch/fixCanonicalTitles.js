import fs from 'fs';

let content = fs.readFileSync('src/data/content.ts', 'utf8');
content = content.replace(/name:\s*'Elearning & learning experience design'/g, "name: 'eLearning & learning experience design'");
content = content.replace(/name:\s*'Custom elearning courseware'/g, "name: 'Custom eLearning courseware'");
content = content.replace(/'Elearning quality assurance'/g, "'eLearning quality assurance'");
content = content.replace(/'Explore elearning'/g, "'Explore eLearning'");
content = content.replace(/'Enterprise saas'/g, "'Enterprise SaaS'");
content = content.replace(/'Enterprise saas development'/g, "'Enterprise SaaS development'");
content = content.replace(/'Mobile app development \(Ios & android\)'/g, "'Mobile app development (iOS & Android)'");
content = content.replace(/'Custom Web application development'/g, "'Custom web application development'");
content = content.replace(/'User acceptance testing \(UAT\) Support'/g, "'User acceptance testing (UAT) support'");
content = content.replace(/'AI-Assisted content authoring'/g, "'AI-assisted content authoring'");
content = content.replace(/'Custom elearning courseware'/g, "'Custom eLearning courseware'");
fs.writeFileSync('src/data/content.ts', content, 'utf8');

let exp = fs.readFileSync('src/pages/expertise/Expertise.tsx', 'utf8');
exp = exp.replace(/name:\s*'eLearning & Learning Experience Design'/g, "name: 'eLearning & learning experience design'");
exp = exp.replace(/name:\s*'Software & EdTech Engineering'/g, "name: 'Software & EdTech engineering'");
exp = exp.replace(/name:\s*'Multimedia & 3D Visual Studio'/g, "name: 'Multimedia & 3D visual studio'");
exp = exp.replace(/name:\s*'Digital Marketing & Growth Strategy'/g, "name: 'Digital marketing & growth strategy'");
exp = exp.replace(/name:\s*'Quality Assurance & Accessibility Engineering'/g, "name: 'Quality assurance & accessibility engineering'");
fs.writeFileSync('src/pages/expertise/Expertise.tsx', exp, 'utf8');

console.log('Fixed canonical names in content.ts and Expertise.tsx');
