import SkillBlock from "./SkillBlock"
import Skills from "./Skills"
import Education from "./Education"
import Experience from "./Experience"

const Resume = ({ navBarHeight }) => {
  return (
    <div
      className="min-h-screen"
      style={{ paddingTop: navBarHeight }}
    >
      <div className="page-frame flex flex-col gap-6 pb-10 md:flex-row">
        <div className="w-full md:w-[24rem] md:flex-shrink-0">
          <div className="section-panel glass-panel glass-panel-strong md:sticky md:top-28">
        <div className="flex flex-col items-center">
          <div className="section-kicker mb-6">Profile</div>
          <img
            alt="Profile"
            src="/static/images/alka3.jpg"
            className="rounded-full w-32 h-32 md:w-52 md:h-52 border-4 border-primary/20 p-1"
          />
          <h2 className="text-xl md:text-2xl mt-5 font-semibold text-center">Mahamadou ABOUBACAR</h2>
          <h4 className="text-base md:text-lg text-base-content/80">Tech Lead Data Consultant</h4>
          <h5 className="text-sm md:text-base tracking-wide text-base-content/60 text-center">
            Data Engineering | Data Science | Machine Learning
          </h5>
          <hr className="border-t border-base-content/20 w-full my-6" />
          <p className="text-sm md:text-base mb-4 rounded-full border border-primary/15 bg-primary/8 px-4 py-2 text-primary">
            Currently working as Freelance - Tech Lead Analytics Data Lab Platform
          </p>
          <p className="text-sm md:text-base text-justify leading-7 text-base-content/78">
            I've worked for {new Date().getFullYear() - 2018}+ years across
            various data engineering and machine learning roles. Started
            as a Research Engineer in machine learning for cyber security, then
            switched to computer vision applied to security video analytics.
            <br />
            I later joined Quantmetry (a cutting edge AI consulting company,
            acquired by Capgemini) as a senior data scientist consultant
            and worked for various customers ranging from public, defense,
            transportation, energy sectors on various subjects such as tweets
            analysis app, web scraping app for supply chain, Reliable AI
            training content creation, building data processing pipelines for
            Renewable energy datalake ...
            <br />
            In my free time, I am mostly interested in subjects related to
            Computer Vision, NLP, on-device machine learning and data
            visualization. That's why I explore high performant languages
            (C/C++, Rust) and web/mobile development (React/react-native,
            Kotlin) You can find some of my side projects on this website and
            also
            <a
              href="https://github.com/AlkaSaliss?tab=repositories"
              rel="noopener noreferrer"
              target="_blank"
              className="link link-primary"
            >
              {" "}
              on github.
            </a>
          </p>
        </div>
          </div>
        </div>
      <div className="w-full flex-grow space-y-6">
        <div className="section-panel glass-panel glass-panel-strong">
            <div className="section-kicker mb-5">Experience</div>
            <Experience
              startYear="July 2024"
              endYear="Now"
              jobName="Tech Lead - Analytics Data Platform"
              company="EDF Power Solutions, France"
              team="DataLab - Analytics"
              showSubjectList={false}
              subject="I helped my customer deploy a Databricks Datalab platform for analytics and ML for all EDF users from various countries and Business Units. I'm currently administering the platform, conducting users upskilling and support sessions, creating data ingestion pipelines from multiple sources (external APIs/Databases, other AWS sources (S3, redshift, RDS, ...)) to help users get data they need for their use cases."
              methods="Data Ingestion, ETL pipelines, Platform Engineering, Monitoring & Alerting"
              tools="Databricks / Spark / SQL, AWS (S3, Athena, Redshift, Sagemaker, Glue, IAM), Gitlab, Terraform/Terragrunt"
            />
            <Experience
              startYear="October 2021"
              endYear="June 2024"
              jobName="Senior Consultant Data Scientist | Data Engineer"
              company="Quantmetry | Capgemini, France"
              team="Computer Vision"
              showSubjectList={true}
              subject={[
                "Worked 2 years at EDF Renouvelables, as tech lead data engineer in a team that builds AWS data pipelines (Lambda/SQS, S3, Athena, Redshift, RDS, EventBridge, Grafana) to ingest and process data coming from solar power sites around the world. The curated data is then used by sites and assets managers to calculate some KPI to assess solar energy production performance",
                "Built a Web data app (Streamlit) for a customer in Transport sector, to allow them to analyze multiple data sources and produce a formatted Excel report. The app cut the analysis time from 1-2 weeks to less than 10mins, allow users to focus on analysis interpretation and ",
                "Did consulting work with various customers on different subjects, such as implementing uncertainty quantification techniques in images segmentation of customer in Defense sector, tweets scrapping and analysis (topic modelling, sentiment analysis), web scraping for supply chain, training content creation on reliable AI topics, ...",
              ]}
              methods="Data ingestion | Data processing | Machine learning | Deep learning | Data analysis/visualization | Software engineering"
              tools="AWS | Python | Spark | Pytorch | Scikit-learn | Docker | Linux | Git"
            />
            <Experience
              startYear="Nov 2018"
              endYear="Oct 2021"
              jobName="Research Engineer - Machine Learning"
              company="Atos, France"
              team="Machine Intelligence for Cyber Security"
              showSubjectList={true}
              subject={[
                <>
                  Worked on machine learning based frameworks for Cyber threat detection. Created a patent for Insiders threat detection using profiling (
                  <a
                    href="https://shorturl.at/ucnw8"
                    rel="noopener noreferrer"
                    target="_blank"
                    className="link link-primary"
                  >
                    link
                  </a>
                  )
                </>,
                "Developed computer vision segmentation models for video surveillance analysis",
              ]}
              methods="Machine learning | Deep learning | Data analysis/visualization | Software engineering"
              tools="Python | Pytorch | Tensorflow/Keras | Scikit-learn | Docker | Linux | Spark"
            />
            <Experience
              startYear="Apr 2018"
              endYear="Sep 2018"
              jobName="Deep learning intern"
              company="Equancy, Paris, France"
              team="Data Intelligence"
              showSubjectList={false}
              subject="Developed a tool to convert natural language questions from business users into SQL queries, to help them gain insight from enterprise data. Used deep learning based sequence-to-sequence models."
              methods="Sequence-to-sequence Deep Learning models"
              tools="Python | Tensorflow/Keras | Spacy | Scikit-learn | AWS"
            />
            <Experience
              startYear="June 2017"
              endYear="Aug 2017"
              jobName="Statistician intern"
              company="Le Crédit Lyonnais (LCL Bank), Paris region, France"
              team="Quantitative Models Validation"
              showSubjectList={false}
              subject="Conducted a study to investigate anomalies observed in credit risk related customer data"
              methods="Regression models | Exploratory data analysis"
              tools="SAS"
            />
            <Experience
              startYear="Feb 2016"
              endYear="June 2016"
              jobName="Statistician/Economist intern"
              company="Laboratoire de Recherches Economiques et Monétaires (LAREM), Dakar, Sénégal"
              team="LAREM"
              showSubjectList={false}
              subject="Did a study on factors that influence innovation in small & medium enterprises in Ivory-Coast"
              methods="Multivariate Probit models | Exploratory data analysis | Statistical "
              tools="R | Stata"
            />
        </div>
        <div className="section-panel glass-panel glass-panel-strong">
            <div className="section-kicker mb-5">Education</div>
            <Education
              startYear={2020}
              endYear={2020}
              degree="Data Engineering Nanodegree"
              schoolName="UDACITY -Online"
              major="ETL pipelines with PostgreSQL | ETL with AWS RedShift/S3 | Big Data with Pyspark and AWS EMR | Data pipelines with Airflow"
            />
            <Education
              startYear={2016}
              endYear={2018}
              degree="Engineering degree in Data Science / Statistics / Data Engineering"
              schoolName="ENSAI - Rennes, France"
              major="Machine Learning Modeling | Statistics/Econometrics | Big Data Engineering | Software & Web Development"
            />
            <Education
              startYear={2012}
              endYear={2016}
              degree="Engineering degree in Statistics / Economics"
              schoolName="ENSAE - Dakar, Senegal"
              major="Statistical modelling | Econometrics | Survey Data collection and analysis | Economics"
            />
        </div>
        <div className="section-panel glass-panel glass-panel-strong">
            <div className="section-kicker mb-5">Skills</div>
            <SkillBlock blockName="Data Engineering">
              <Skills
                skill="Data ingestion pipelines on AWS (Lambda, SQS, SNS, S3, Glue, SageMaker)"
                progress={74}
              />
              <Skills skill="Data warehouse (Redshift, RDS)" progress={74} />
              <Skills
                skill="Data processing (Pandas, Polars, Spark)"
                progress={90}
              />
              <Skills
                skill="Monitoring/Alerting (CloudWatch metrics, and alarms, SNS, Grafana)"
                progress={74}
              />
              <Skills
                skill="CI/CD (Codecommit, Codebuild, CodePipeline, Codeartifact)"
                progress={74}
              />
            </SkillBlock>
            <hr className="border-t border-base-content/15 my-6" />
            <SkillBlock blockName="Data Science">
              <Skills
                skill="Linear models | Tree-based models | Clustering techniques (Scikit-learn)"
                progress={90}
              />
              <Skills
                skill="Deep Learning (Pytorch, Tensorflow/Keras)"
                progress={90}
              />
              <Skills
                skill="Data Analysis (Pandas, Numpy, Jupyter)"
                progress={90}
              />
              <Skills
                skill="Data Viz (d3.js, Matplotlib, Bokeh, Plotly)"
                progress={80}
              />
            </SkillBlock>
            <hr className="border-t border-base-content/15 my-6" />
            <SkillBlock blockName="Software | Web | Mobile Dev">
              <Skills skill="Python" progress={95} />
              <Skills skill="Linux | Bash | Docker" progress={70} />
              <Skills skill="Git" progress={80} />
              <Skills skill="Javascript | React | React-Native" progress={49} />
              <Skills skill="C++ | Rust" progress={49} />
              <Skills skill="Kotlin | Android studio" progress={49} />
              <Skills skill="HTML | CSS" progress={49} />
            </SkillBlock>
        </div>
        </div>
      </div>
    </div>
  )
}

export default Resume
