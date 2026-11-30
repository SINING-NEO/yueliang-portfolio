// Project data for Yue Liang Portfolio V2
const GH = 'https://github.com/yueliangg/';
const CAT = {data:['01','data','Data analytics'], ai:['02','machine learning','Machine learning'], web:['03','web','Web']};
const esc = s => String(s).replace(/[&<>]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const pad = n => String(n).padStart(2,'0');
const P = [
 {id:'catch', cat:'data', title:'Catch & Go', sub:'MRT location analytics for an AR game pilot', tags:['Power BI','DAX','Azure Maps'], role:'Team',
  one:'Shortlisted five MRT areas by player reach and recommended a two-site pilot.',
  intro:'Our team built an interactive Power BI report to choose where a mobile AR game should pilot its new creatures in Singapore.',
  problem:'The busiest area is not always the best launch site. A good pilot needs nearby players, decent public Wi-Fi, easy MRT access and suitable public spots. We had a 200-resident survey plus MRT and Wi-Fi location data to decide with.',
  steps:['Profiled the 200 survey respondents by age, gender, income and weekly gaming hours.','I built the Player Reach page: an Azure Maps view of reach by MRT area, a ranked Top 5 chart and a region slicer.','I defined estimated reach as the total household size of residents whose nearest station is each MRT.','The team then scored the shortlisted areas on Wi-Fi support, MRT distance and nearby public hotspots.'],
  stats:[['31','estimated reach for Yishun, the highest'],['4 of 4','criteria met by Lakeside'],['2','pilot sites recommended']],
  mine:'I owned Rising Insight 1, Potential Player Reach. Its Top 5 list became the shortlist for the rest of the report.',
  findings:[["Reach and readiness rarely line up.", "Lakeside has strong reach (29) but only 2 nearby Wi-Fi hotspots, about 0.97 km away on average. The busiest areas are not automatically the best launch sites."], ["One area met every criterion.", "Lakeside is the only MRT area in the top group for all four criteria. Choa Chu Kang meets three of the four."], ["The audience is broad.", "Residents aged 50 and above are the largest group (48.5%), and 2 to 4 hours of play a week is the most common pattern, so the pilot does not need to target one narrow group."]],
  decisions:[["Measure reach by household size, not by respondent count", "Each survey respondent stands for a whole household, so summing household size by nearest MRT estimates how many potential players live around each station."], ["Shortlist on reach first, then score the rest", "My Top 5 by reach became the shortlist, so the team only compared Wi-Fi, MRT access and hotspots for areas with enough players to matter."], ["Recommend a two-site pilot, not a full rollout", "A controlled pilot at Lakeside and Choa Chu Kang lets the company track turnout, repeat play and connection quality before expanding."]],
  tools:'Power BI, DAX, Azure Maps', repo:'catch-go_mrt_analysis', cover:{img:'../assets/cg_reach.jpg'},
  figs:[['../assets/cg_reach.jpg','My Player Reach page: Yishun, Lakeside and Choa Chu Kang lead on estimated reach',1],['../assets/cg_wifi.jpg','Wi-Fi support is a trade-off: some high-reach areas have fewer or farther hotspots'],['../assets/cg_rec.jpg','The recommendation: a two-site pilot at Lakeside and Choa Chu Kang']]},
 {id:'library', cat:'data', title:'Library Data Warehouse', sub:'Borrowing analytics in MySQL', tags:['MySQL','Star schema','ETL'], role:'Team',
  one:'Found that 2025 growth came from members borrowing more often (+332%), not from new members.',
  intro:'Turned 12,343 historical library loans into a MySQL star-schema warehouse, then queried it to explain how borrowing changed.',
  problem:'The records had invalid values, inconsistent formats and mismatched status fields, so even simple counts could not be trusted. The library needed a clean warehouse that could answer planning questions about members, books and staff.',
  steps:['The team fixed 11 data quality issues across member, loan, book-copy and staff records.','Designed a star schema with one FactLoan table and four dimensions: Member, Book, Staff and Time.','Built the ETL and reconciled the warehouse against the source: 12,343 loans in, 12,343 out.','I wrote all 8 analytical queries, covering trends, seasonality, genres, membership tiers, staff workload and borrower behaviour.'],
  stats:[['+332%','loans per active borrower in 2025'],['+4.5%','growth in active borrowers'],['19.75%','of all loans came from the top 10 borrowers']],
  mine:'I wrote all 8 analyses. I also migrated the book data into MongoDB and ran a research study on preventing double loans with MySQL row-level locking.',
  findings:[["Growth came from existing members.", "From 2024 to 2025, active borrowers grew only 4.5%, while loans per active borrower rose 332%."], ["Late returns stayed under control.", "The overdue rate held between 7.1% and 8.7% as volume grew, with average lateness of about 10 days."], ["A few members drive a large share.", "The top 10 borrowers, 3.3% of all borrowers, made 19.75% of completed loans. Premium members borrowed the most per person (68 loans) and had the lowest overdue rate."]],
  decisions:[["Key the time dimension on the loan start date", "Linking each loan to its start date makes yearly trends and monthly seasonality simple to query."], ["Reconcile the warehouse before analysing it", "Checking 12,343 loans in against 12,343 out confirmed the ETL lost nothing, so every analysis rests on complete data."], ["Normalise before comparing", "Comparing monthly shares instead of raw counts, and loans per title instead of total loans, stops busy years and large genres from dominating the results."]],
  tools:'MySQL, SQL, MongoDB, Excel', repo:'library-data-warehouse-sql', cover:{motif:'library'},
  figs:[['motif:library','Loans per active borrower jumped in 2025',1],['../assets/lib_schema.jpg','The star schema: one FactLoan table linked to Member, Book, Staff and Time'],['../assets/lib_a8.jpg','Active borrowers barely grew while loans per borrower soared']]},
 {id:'energy', cat:'data', title:'Energy Forecasting', sub:'Five years of monthly utility use', tags:['Python','SARIMA','Time series'], role:'Individual',
  one:'Forecast electricity use within 2.6% error on unseen test data.',
  intro:'Forecast a building’s monthly gas, electricity and water use for the next 60 months from 33 years of history (1990 to 2023).',
  problem:'Budget planning needs to know what each utility will cost years ahead. The three series behave very differently, so one model would not fit all of them.',
  steps:['Decomposed each series into trend, seasonality and noise, and found the three utilities move independently.','Split the data in time order and used ADF tests and rolling statistics to difference only electricity.','Compared ARIMA, SARIMA and Holt-Winters against Seasonal Naive and Mean benchmarks, choosing each model by its average error over four validation windows.','Evaluated the final models once on unseen test data, checked their residuals, then produced 60-month forecasts with 95% intervals.'],
  stats:[['2.6%','electricity test error (MAPE)'],['76%','less error from adding seasonality'],['11%','less error by validating on four windows, not one']],
  findings:[["Electricity is predictable; gas and water mostly are not.", "Electricity has a strong yearly cycle and is forecast within 2.6%. Gas and water are mostly irregular, so their forecasts settle at long-run averages with wide ranges."], ["One validation window can mislead.", "A model that looked best on 2016 to 2019 was 11% worse when scored across four validation windows."], ["Demand looks flat, not rising.", "Forecast electricity use grows only about 0.5% a year, so budgets should plan for January peaks rather than steady growth."]],
  decisions:[["Difference only electricity", "ADF tests and rolling statistics showed only electricity has a lasting trend. Differencing gas and water made their forecasts worse."], ["Choose models on four windows, never on the test set", "Averaging error over four validation windows avoids picking a model that only suits one period. The test set was used once, at the end."], ["Keep the flat gas and water forecasts", "Seasonal alternatives looked more realistic but were 16% to 45% less accurate. A flat line is the honest average when the swings cannot be predicted."]],
  tools:'Python, pandas, statsmodels, scikit-learn', repo:'energy-consumption-forecasting', cover:{motif:'energy'},
  figs:[['../assets/en_forecast.jpg','Electricity keeps its January peaks; gas and water settle at their long-run averages',1],['../assets/en_season.jpg','Seasonality cuts electricity error by 76% but makes gas worse'],['../assets/en_decomp.jpg','Electricity: a trend that levels off after 2013, plus a strong yearly cycle']]},
 {id:'segments', cat:'data', title:'Customer Segmentation', sub:'Six groups from 200 mall customers', tags:['scikit-learn','K-Means','Clustering'], role:'Individual',
  one:'Found a high-income, low-spending group worth targeting.',
  intro:'Grouped 200 shopping-mall customers into segments a marketing team could actually act on.',
  problem:'Income alone did not predict spending, so targeting by income bands would miss people. The mall needed groups based on how customers actually behave.',
  steps:['Explored age, income and spending, then capped income outliers and scaled features inside scikit-learn pipelines.','Chose k = 6 using the elbow method, silhouette analysis and a dendrogram.','Compared K-Means with Agglomerative (Ward) clustering on Silhouette, Davies-Bouldin and Calinski-Harabasz scores.','Profiled each segment and ranked them by marketing priority.'],
  stats:[['6','customer segments'],['0.443','silhouette score with K-Means'],['16.5%','of customers were Wealthy Savers']],
  findings:[["Income does not decide spending.", "The two high-income groups behave in opposite ways: Premium Customers average a spending score of 82, Wealthy Savers only 17."], ["High spenders are young.", "Both high-spending segments have an average age under 33."], ["Wealthy Savers are the biggest opportunity.", "They have the highest average income (about $89k) but one of the lowest spending scores, and make up 16.5% of customers."]],
  decisions:[["Leave gender out of the clustering", "Every segment is between 42% and 63% female, so gender would add a dimension without separating the groups. It is used for profiling only."], ["Cap income at the 95th percentile", "A few very high earners would otherwise pull the distance-based clusters towards them."], ["Choose k with three methods and a business check", "The elbow method, silhouette scores and a dendrogram guided the choice of six groups, and each group maps to a distinct marketing action."]],
  tools:'Python, pandas, scikit-learn, SciPy', repo:'customer-segmentation-clustering', cover:{motif:'segments'},
  figs:[['../assets/seg_clusters.jpg','Six segments: the two high-income groups spend in opposite ways',1],['../assets/seg_k.jpg','Choosing k: the elbow method and silhouette scores used to settle on six segments',1]]},
 {id:'house', cat:'data', title:'House Price Prediction', sub:'What drives a sale price', tags:['scikit-learn','Ridge','Optuna'], role:'Individual',
  one:'Cut prediction error by about $74k against a baseline, using fewer features.',
  intro:'Built a regression model to predict house sale prices and explain which property features move the price most.',
  problem:'Buyers and sellers want a fair price estimate, and they want to know why. With only 545 records, a complex model could easily overfit, so the model also had to stay explainable.',
  steps:['Explored 545 property records and found floor area and number of toilets drive price most, with diminishing returns for very large homes.','Encoded categorical data and engineered 9 new features, including room ratios, interaction terms and squared terms.','Compared Linear Regression, Ridge, Random Forest and Gradient Boosting against a dummy baseline using RMSE, MAE and R².','Tuned Ridge with Optuna, read its standardised coefficients, then cut the model from 18 to 10 features.'],
  stats:[['~$74k','lower error than the baseline'],['$152,482','final RMSE (R² ≈ 0.54)'],['18 → 10','features after selection']],
  findings:[["Size and toilets matter most.", "House area (r = 0.54) and number of toilets (r = 0.52) are the strongest predictors of price."], ["Bigger is not always pricier.", "Price rises more slowly for very large houses. The most expensive homes are mid-sized, at 740 to 1,000 sqm."], ["Renovation pays off mainly in larger homes.", "Furnishing adds the most value to houses with more bedrooms, while city has very little effect on price."]],
  decisions:[["Choose Ridge over tree ensembles", "With only 545 houses, linear models beat Random Forest and Gradient Boosting once the engineered features captured the non-linear patterns, and they stay explainable."], ["Cut the model from 18 to 10 features", "The smaller model was slightly more accurate and much easier to explain."], ["Fit the scaler on training data only", "Scaling after the split keeps test data out of training, so the reported error is a fair estimate."]],
  tools:'Python, pandas, scikit-learn, Optuna', repo:'House-Price-Prediction', cover:{motif:'house'},
  figs:[['../assets/hp_coef.jpg','Area and toilets raise the predicted price most; the squared area term shows diminishing returns',1],['../assets/hp_scatter.jpg','Price rises with area, but the most expensive homes are mid-sized'],['../assets/hp_rmse.jpg','Feature trimming and tuning each lowered error slightly']]},
 {id:'income', cat:'data', title:'Income & Employment Analysis', sub:'Education, work and job satisfaction', tags:['Python','Pandas','Statistics'], role:'Team',
  one:'Found career opportunities matter more to job ratings than work-life balance.',
  intro:'Explored how education, occupation and workplace conditions relate to income, employability and job satisfaction in Singapore.',
  problem:'Students choosing a course, and employers keeping staff, both want to know what actually drives pay and satisfaction. The answer was spread across three different public datasets.',
  steps:['Combined graduate employment outcomes, MOM income statistics and Glassdoor employee reviews.','Cleaned the data and compared income across schools, occupations, age groups and qualifications.','Compared employment rates by degree field and income gaps by gender.','Measured how workplace factors relate to overall rating and to whether employees recommend the company.'],
  stats:[['3','public datasets combined'],['0.66','correlation of career opportunities with overall rating'],['0.52','work-life balance, the weakest link to rating']],
  mine:'Team project with one classmate.',
  findings:[["Career growth drives job ratings.", "Career opportunities have the strongest link to overall rating (0.66). Work-life balance has the weakest (0.52)."], ["Qualifications raise income, and the gap widens.", "Income increases with qualification level, and the difference grows with age."], ["Gender gaps are largest at the top.", "Gender wage gaps are more pronounced in high-income occupations."]],
  decisions:[["Combine three public datasets", "No single source covered education, pay and satisfaction, so graduate outcomes, MOM income statistics and Glassdoor reviews were analysed together."], ["Break averages down by group", "Comparing income by age, qualification and gender shows patterns that a single average would hide."]],
  tools:'Python, pandas, NumPy, Matplotlib, Seaborn', repo:'sg-employment-analysis', cover:{motif:'income'},
  figs:[['../assets/inc_age.jpg','Income rises with qualification, and the gap widens with age',1],['../assets/inc_corr.jpg','Career opportunities relate most strongly to overall rating'],['../assets/inc_emp.jpg','Employment rates differ by degree field']]},
 {id:'failure', cat:'ai', title:'Machine Failure Prediction', sub:'Catching rare breakdowns early', tags:['scikit-learn','Random Forest','Optuna'], role:'Individual',
  one:'Caught 118 of 136 failures with only 2 false alarms.',
  intro:'Predicted factory machine failures from sensor data, so maintenance can happen before a breakdown.',
  problem:'Only 3.4% of the 20,000 machines were faulty. A model that always says "working" scores 96.6% accuracy and catches nothing, so I judged models on precision, recall and F1 instead.',
  steps:['Found that faulty machines run under heavier load: higher torque (53.7 vs 39.9 Nm), lower speed and more tool wear.','Kept test data out of preprocessing: stratified split first, then imputation and scaling fitted on training data only.','Engineered Power (torque × speed) and Temp_Diff to capture load and heat.','Compared five classifiers against a dummy baseline, then tuned Random Forest with GridSearchCV and 5-fold cross-validation.'],
  stats:[['118 / 136','failures caught'],['2','false alarms out of 3,864 working machines'],['0.922','F1 score']],
  findings:[["Faulty machines work harder.", "They run at higher torque (median 53.7 vs 39.9 Nm), lower speed and with more tool wear."], ["Failures happen at both extremes.", "Some faulty machines have very low torque or run above 2,500 rpm. These non-linear patterns are why tree-based models worked best."], ["Four features do most of the work.", "Tool wear, torque, rotation speed and the engineered Power feature make up about 80% of the model’s importance."]],
  decisions:[["Judge models on F1, not accuracy", "Only 3.4% of machines fail, so a model that always says “working” scores 96.6% accuracy and catches nothing."], ["Split the data before any preprocessing", "Imputing and scaling with training-set values only keeps test data out of the model."], ["Pick the tuned Random Forest over the tuned Decision Tree", "It had the highest F1 and the fewest false alarms, and its cross-validated F1 (0.892 vs 0.833) showed it was more reliable."]],
  tools:'Python, pandas, scikit-learn, Optuna', repo:'machine-failure-prediction-ml', cover:{motif:'failure'},
  figs:[['../assets/mf_cm.jpg','Tuning caught 8 more failures at the cost of only 2 false alarms',1],['../assets/mf_fi.jpg','Tool wear, torque, speed and Power drive the predictions'],['../assets/mf_dist.jpg','Only 3.4% of machines failed, so accuracy alone is misleading']]},
 {id:'letters', cat:'ai', title:'Handwritten Letter Recognition', sub:'CNNs on EMNIST', tags:['TensorFlow','CNN','EMNIST'], role:'Individual',
  one:'Raised test accuracy from 91.13% to 94.40%.',
  intro:'Trained convolutional neural networks to read handwritten A to Z letters from the EMNIST dataset.',
  problem:'Handwriting varies a lot, and some letters look almost identical. The goal was a model that generalises well, and an honest look at where it still fails.',
  steps:['Preprocessed 88,000+ images: normalised pixels, fixed the dataset’s rotated orientation and encoded labels.','Built three CNN versions, adding batch normalisation, dropout, early stopping and data augmentation step by step.','Analysed the confusion matrix class by class to see which letters it mixed up.','Explored CBAM attention in a follow-up experiment aimed at the look-alike letters.'],
  stats:[['94.40%','test accuracy'],['+3.27','points over the baseline model'],['I vs L','the hardest pair to tell apart']],
  findings:[["Augmentation gave the biggest lift.", "Small rotations, zooms and shifts raised test accuracy to 94.40% and cut the letters below 90% accuracy from six to three."], ["I and L remain the hardest pair.", "At 28 × 28 pixels, many handwritten I and L samples look almost identical."], ["More complexity did not help.", "Adding CBAM attention reduced L-to-I errors but increased I-to-L errors, with no net gain and a higher training cost."]],
  decisions:[["Clean the data before training", "Removed invalid labels and duplicate rows, leaving 88,798 images, and fixed the dataset’s rotated orientation."], ["Augment without horizontal flips", "Flipping a letter can change its identity, so augmentation used only rotations, zooms and shifts."], ["Test attention with controlled, multi-seed runs", "Comparing CBAM against the same architectures across three seeds showed it was not a real improvement."]],
  tools:'Python, TensorFlow/Keras, NumPy', repo:'handwritten-character-recognition-cnn', cover:{motif:'letters'},
  figs:[['../assets/cnn_letters.jpg','One sample per letter after fixing the dataset’s rotated orientation',1],['../assets/cnn_cm.jpg','Confusion matrix, A to Z: the clearest remaining error is I and L'],['../assets/cnn_il.jpg','Why I and L get confused: many samples look the same at 28 × 28']]},
 {id:'gan', cat:'ai', title:'CIFAR-10 Image Generation', sub:'VAE vs DCGAN', tags:['TensorFlow','DCGAN','VAE'], role:'Team',
  one:'Lowered FID to 75.27 with an EMA DCGAN.',
  intro:'Compared two generative models, a VAE and a DCGAN, on the CIFAR-10 dataset, then improved the stronger one.',
  problem:'Generated images can look fine at a glance and still be poor, so we needed a fair, repeatable way to compare models instead of judging by eye.',
  steps:['Built baseline VAE and DCGAN models in TensorFlow/Keras with fixed seeds and controlled data splits.','Compared them using FID for image quality and average pairwise MSE for variety, plus training diagnostics.','Tested DCGAN improvements one at a time and kept only those that lowered validation FID.','Used exponential moving average (EMA) weights for the final generator and produced 1,000 images.'],
  stats:[['96.98','DCGAN FID, against 236.8 for the VAE'],['75.27','final EMA DCGAN FID'],['22.4%','lower FID than the baseline DCGAN']],
  mine:'Team project with one classmate.',
  findings:[["The DCGAN clearly beat the VAE.", "Its baseline FID was 96.98 against 236.8 for the VAE, with sharper and more structured images."], ["Averaged weights gave the best generator.", "Using exponential moving average (EMA) weights lowered FID to 75.27, 22.4% better than the baseline DCGAN."]],
  decisions:[["Measure quality instead of judging by eye", "FID for image quality and average pairwise MSE for variety give a fair, repeatable comparison."], ["Change one thing at a time", "Each DCGAN improvement was kept only if it lowered validation FID."], ["Fix seeds and data splits", "Fixed random seeds and controlled splits make the results reproducible."]],
  tools:'Python, TensorFlow/Keras, NumPy, SciPy', repo:'cifar10-vae-dcgan', cover:{img:'../assets/gan_grid.jpg'},
  figs:[['../assets/gan_grid.jpg','48 images generated by the final EMA DCGAN'],['../assets/gan_fid.jpg','Validation FID across experiments: only changes that lowered it were kept'],['../assets/gan_interp.jpg','Moving smoothly between images in latent space',1]]},
 {id:'pizza', cat:'ai', title:'Pizza Review Sentiment', sub:'SimpleRNN vs LSTM', tags:['TensorFlow','LSTM','NLP'], role:'Individual',
  one:'Improved accuracy from 83.05% to 87.29% with an LSTM.',
  intro:'Classified pizza reviews as negative, neutral or positive using recurrent neural networks.',
  problem:'The reviews mix English and Malay, use negation like "not bad", and are sometimes labelled inconsistently. That makes sentiment harder than it looks.',
  steps:['Explored 781 reviews: score distribution, language mix and class balance.','Built a SimpleRNN baseline, then an LSTM to handle longer context.','Watched the training curves for overfitting and tuned the LSTM on validation performance.','Read through misclassified reviews to understand failures caused by ambiguity, negation and noisy labels.'],
  stats:[['87.29%','LSTM test accuracy'],['83.05%','SimpleRNN baseline'],['0.8736','weighted F1 score']],
  findings:[["The LSTM handles context better.", "It reached 87.29% accuracy and a weighted F1 of 0.8736, 4.24 points above the SimpleRNN."], ["Most errors come from the text itself.", "Misclassified reviews were often ambiguous, used negation such as “not bad”, or carried labels that did not match their wording."]],
  decisions:[["Start from a simple baseline", "The SimpleRNN set a reference point, so the gain from the LSTM could be measured."], ["Read the mistakes, not just the score", "Going through misclassified reviews showed problems that accuracy hides, such as negation and noisy labels."]],
  tools:'Python, TensorFlow/Keras, NLP', repo:'pizza-review-sentiment-analysis', cover:{motif:'pizza'},
  figs:[['../assets/pz_sent.jpg','Sentiment by language: the reviews mix English and Malay',1],['../assets/pz_cm.jpg','Where the improved LSTM still makes mistakes'],['../assets/pz_curves.jpg','Training and validation curves, used to spot overfitting']]},
 {id:'dqn', cat:'ai', title:'DQN Pendulum Control', sub:'Reinforcement learning under four gravities', tags:['TensorFlow','DQN','OpenAI Gym'], role:'Team',
  one:'Beat random, zero-torque and rule-based controllers in every gravity setting.',
  intro:'Trained a Deep Q-Network to swing up and balance a pendulum, then tested how changing gravity changes the problem.',
  problem:'A pendulum needs continuous torque, but DQN picks from a fixed set of actions. We also wanted to know whether one trained setup holds up when the physics change.',
  steps:['Turned continuous torque into 9 discrete actions from -2 to 2, and built a 3 → 128 → 128 → 9 network.','Trained and evaluated the agent under default, free-fall, anti-gravity and supergravity settings.','Tuned learning rate, target update frequency, epsilon decay and action count, then checked the chosen setup across 3 seeds.','Compared against Random, Zero-Torque and heuristic controllers, and plotted angle, velocity and torque to explain behaviour.'],
  stats:[['-54.21','mean reward in free-fall, the easiest setting'],['-305.38','mean reward under supergravity, the hardest'],['9','actions, which beat a 5-action version']],
  mine:'Team project with one classmate.',
  findings:[["Gravity changes the difficulty a lot.", "Mean reward ranged from -54.21 in free-fall to -305.38 under supergravity, where the pendulum swings faster and is harder to control."], ["The learned policy beats simple controllers.", "The DQN outperformed random, zero-torque and heuristic controllers in every gravity setting."], ["Tuning helped stability more than score.", "The chosen epsilon decay learned faster and was steadier late in training, with a modest gain in final reward."]],
  decisions:[["Turn continuous torque into 9 actions", "DQN needs a fixed set of actions. Nine actions gave better evaluation results and stability than five."], ["Check results across three seeds", "Repeating training with three seeds showed the improvement was not a one-off."], ["Explain behaviour, not just reward", "Plotting angle, velocity and torque showed how the agent reacted under each gravity setting."]],
  tools:'Python, TensorFlow/Keras, NumPy, OpenAI Gym', repo:'dqn-pendulum-gravity', cover:{motif:'dqn'},
  figs:[['../assets/dqn_angle.jpg','With no torque, gravity alone changes how the pendulum moves',1],['../assets/dqn_base.jpg','The DQN outperforms every non-learning controller',1]]},
 {id:'runway', cat:'web', title:'Runway Star', sub:'A gamified wellness app', tags:['Node.js','Express','MySQL'], role:'Individual',
  one:'Healthy habits earn points that buy outfits for competitive fashion shows.',
  intro:'A full-stack app where users complete real-life wellness challenges, earn rewards, dress their avatar and compete in fashion shows.',
  problem:'Wellness apps are easy to forget. I wanted a loop that keeps people coming back: real habits earn in-game rewards, and rewards lead to something fun to compete in.',
  steps:['Designed a relational MySQL schema for users, challenges, inventory, currencies and events.','Built a RESTful API in Node.js and Express with full CRUD for each part of the game.','Added a dual currency system: points from challenges, diamonds for top fashion-show finishers.','Built the frontend pages, from sign-up and challenges to the store, profile and fashion show rankings, and tested the API with Postman.'],
  stats:[['3','habits tracked: sleep, hydration and exercise'],['2','currencies: points and diamonds'],['7','app pages, from sign-up to the runway']],
  findingsTitle:"How the game loop works",
  findings:[["Real habits earn points.", "Completing sleep, hydration and exercise challenges earns points to spend on outfits."], ["Outfits raise attraction.", "Each item increases the avatar’s attraction score, which decides fashion show rankings."], ["Winning earns a premium currency.", "The top 3 in each show earn diamonds, which buy rare items. That gives users a reason to keep coming back."]],
  decisions:[["Use two currencies, not one", "Points reward everyday habits and diamonds reward competition, so rare items stay meaningful."], ["Secure accounts with hashed passwords and JWT", "Passwords are stored as hashes, and protected routes require a signed token."], ["Model the game in a relational schema", "Users, challenges, completions, inventory and shows are linked tables, so balances and rankings stay consistent."]],
  tools:'Node.js, Express.js, MySQL, Bootstrap, Postman', repo:'RunwayStar-WellnessChallengeGamification', cover:{img:'../assets/rs_cover.jpg'},
  figs:[['../assets/rs_items.jpg','Fashion items bought with points and diamonds raise a user’s attraction score',1],['../assets/rs_avatars.jpg','Avatar options'],['../assets/rs_bg_pink.jpg','One of the app backgrounds']]}
];

/* ---- lavender data-viz motifs (for cards / figures without a photo) ---- */
let uid = 0;
function moonSVG(){
  const i = ++uid;
  return `<svg viewBox="0 0 200 200" aria-hidden="true">
  <defs>
    <linearGradient id="mg${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".4" stop-color="#E8DEFF"/><stop offset="1" stop-color="#8E7BFF"/></linearGradient>
    <linearGradient id="me${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#B9A8FF" stop-opacity=".25"/></linearGradient>
    <radialGradient id="mh${i}" cx=".32" cy=".28" r=".55"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".65" stop-color="#fff" stop-opacity="0"/></radialGradient>
    <radialGradient id="crater${i}" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#7C5CFF" stop-opacity=".22"/><stop offset="1" stop-color="#7C5CFF" stop-opacity="0"/></radialGradient>
    <mask id="mm${i}"><rect width="200" height="200" fill="white"/><circle cx="134" cy="70" r="70" fill="black"/></mask>
  </defs>
  <g mask="url(#mm${i})">
    <circle cx="100" cy="100" r="82" fill="url(#mg${i})"/>
    <circle cx="100" cy="100" r="82" fill="url(#mh${i})"/>
    <circle cx="100" cy="100" r="80.5" fill="none" stroke="url(#me${i})" stroke-width="3"/>
    <circle cx="78" cy="92" r="14" fill="url(#crater${i})"/>
    <circle cx="118" cy="124" r="10" fill="url(#crater${i})"/>
    <circle cx="92" cy="130" r="7" fill="url(#crater${i})"/>
  </g>
  </svg>`;
}
const STAR_MARK = '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 0c.6 6.3 5.7 11.4 12 12-6.3.6-11.4 5.7-12 12-.6-6.3-5.7-11.4-12-12C6.3 11.4 11.4 6.3 12 0z"/></svg>';
function motif(kind){
  const bg = '<rect width="400" height="275" fill="url(#bgm)"/>';
  const defs = '<defs><linearGradient id="bgm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F1ECFF"/><stop offset="1" stop-color="#E3E9FF"/></linearGradient></defs>';
  let g = '';
  if(kind==='library'){
    const v=[2.12,2.37,3.02,3.80,6.01,25.99], yrs=[2020,2021,2022,2023,2024,2025], max=26, x0=52, w=40, gap=14, base=228, h=170;
    v.forEach((d,i)=>{const bh=d/max*h, x=x0+i*(w+gap); g+=`<rect x="${x}" y="${base-bh}" width="${w}" height="${bh}" rx="7" fill="${i===5?'#5B3F9E':'#C9BCFF'}"/><text x="${x+w/2}" y="${base+20}" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="11" fill="#5E5575">${yrs[i]}</text><text x="${x+w/2}" y="${base-bh-8}" text-anchor="middle" font-family="Outfit,sans-serif" font-size="12" fill="#2A2140">${d.toFixed(2)}</text>`});
    g+=`<text x="40" y="38" font-family="Instrument Serif,serif" font-style="italic" font-size="38" fill="#5B3F9E">+332%</text><text x="40" y="58" font-family="Outfit,sans-serif" font-size="12" fill="#5E5575">average loans per active borrower</text>`;
  }
  if(kind==='energy'){
    let d='M30 190', band='', pts=[];
    for(let x=30;x<=370;x+=3){const t=(x-30)/340; const tt=Math.min(t,(270-30)/340); const y=200-tt*70-Math.sin(t*Math.PI*18)*18*(.7+t*.5); pts.push([x,y]); d+=` L${x} ${y.toFixed(1)}`;}
    const fx=270; const up=pts.filter(p=>p[0]>=fx).map(p=>`${p[0]} ${(p[1]-14-(p[0]-fx)*.12).toFixed(1)}`), dn=pts.filter(p=>p[0]>=fx).map(p=>`${p[0]} ${(p[1]+14+(p[0]-fx)*.12).toFixed(1)}`).reverse();
    band=`<path d="M${up.join(' L')} L${dn.join(' L')} Z" fill="#7C5CFF" opacity=".16"/>`;
    g+=band+`<line x1="${fx}" y1="60" x2="${fx}" y2="240" stroke="#7C5CFF" stroke-dasharray="4 5" opacity=".5"/><path d="${d}" fill="none" stroke="#5B3F9E" stroke-width="2.4" stroke-linejoin="round"/><text x="${fx+8}" y="74" font-family="JetBrains Mono,monospace" font-size="10" fill="#5E5575">FORECAST</text><text x="34" y="44" font-family="Instrument Serif,serif" font-style="italic" font-size="38" fill="#5B3F9E">2.6%</text><text x="34" y="64" font-family="Outfit,sans-serif" font-size="12" fill="#5E5575">electricity test error</text>`;
  }
  if(kind==='segments'){
    let s=11; const r=()=>{s=(s*9301+49297)%233280; return s/233280;};
    const C=[[90,80],[300,70],[200,140],[95,215],[305,210],[200,232]], col=['#5B3F9E','#7C5CFF','#A08BFF','#C3B4FF','#6C6CF0','#E4A6DB'];
    C.forEach((c,k)=>{for(let i=0;i<22;i++){const a=r()*6.28, rr=r()*30; g+=`<circle cx="${(c[0]+Math.cos(a)*rr*1.4).toFixed(1)}" cy="${(c[1]+Math.sin(a)*rr).toFixed(1)}" r="4.2" fill="${col[k]}" opacity=".85"/>`;}});
    g+=`<text x="372" y="262" text-anchor="end" font-family="JetBrains Mono,monospace" font-size="10" fill="#5E5575">6 SEGMENTS · SILHOUETTE 0.443</text>`;
  }
  if(kind==='failure'){
    const cols=17, cell=17, x0=56, y0=86;
    for(let i=0;i<136;i++){const x=x0+(i%cols)*cell, y=y0+Math.floor(i/cols)*cell; g+= i<118 ? `<circle cx="${x}" cy="${y}" r="5.6" fill="#5B3F9E"/>` : `<circle cx="${x}" cy="${y}" r="5" fill="none" stroke="#D88BCF" stroke-width="1.8"/>`;}
    g+=`<text x="56" y="50" font-family="Instrument Serif,serif" font-style="italic" font-size="38" fill="#5B3F9E">118 / 136</text><text x="56" y="70" font-family="Outfit,sans-serif" font-size="12" fill="#5E5575">faulty machines caught by the tuned model</text>`;
  }
  if(kind==='letters'){
    const L='ABCDEFGHJKMNOPQRSTUVWXYZ'; let t='';
    for(let i=0;i<48;i++){const x=24+(i%12)*31, y=40+Math.floor(i/12)*62; t+=`<text x="${x}" y="${y}" font-family="Instrument Serif,serif" font-size="22" fill="#2A2140" opacity=".09">${L[i%L.length]}</text>`;}
    g+=t+`<text x="120" y="190" font-family="Instrument Serif,serif" font-size="170" fill="#5B3F9E">I</text><text x="190" y="190" font-family="Instrument Serif,serif" font-style="italic" font-size="170" fill="#7C5CFF">L</text><text x="200" y="250" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="10" fill="#5E5575">94.40% TEST ACCURACY</text>`;
  }
  if(kind==='pizza'){
    const rows=[['Negative',201,'#D88BCF'],['Neutral',233,'#A08BFF'],['Positive',347,'#5B3F9E']];
    rows.forEach((r,i)=>{const y=96+i*52, w=r[1]/347*230; g+=`<text x="40" y="${y+17}" font-family="Outfit,sans-serif" font-size="13" fill="#2A2140">${r[0]}</text><rect x="118" y="${y}" width="${w}" height="26" rx="8" fill="${r[2]}"/><text x="${118+w+8}" y="${y+18}" font-family="JetBrains Mono,monospace" font-size="11" fill="#5E5575">${r[1]}</text>`;});
    g+=`<text x="40" y="50" font-family="Instrument Serif,serif" font-style="italic" font-size="38" fill="#5B3F9E">87.29%</text><text x="40" y="70" font-family="Outfit,sans-serif" font-size="12" fill="#5E5575">LSTM accuracy on 781 reviews</text>`;
  }
  if(kind==='house'){
    let sd=5; const r=()=>{sd=(sd*9301+49297)%233280; return sd/233280;};
    for(let i=0;i<70;i++){const x=50+r()*310, base=230-(x-50)*.48, y=base+(r()-.5)*70; g+=`<circle cx="${x.toFixed(1)}" cy="${Math.max(80,Math.min(250,y)).toFixed(1)}" r="4" fill="#A08BFF" opacity=".7"/>`;}
    g+=`<line x1="50" y1="232" x2="362" y2="84" stroke="#5B3F9E" stroke-width="2.6" stroke-linecap="round"/><text x="40" y="50" font-family="Instrument Serif,serif" font-style="italic" font-size="38" fill="#5B3F9E">−$74k</text><text x="40" y="70" font-family="Outfit,sans-serif" font-size="12" fill="#5E5575">error, compared with the baseline</text>`;
  }
  if(kind==='income'){
    const lines=[[[60,226],[120,214],[180,206],[240,203],[300,205],[360,210]],[[60,222],[120,200],[180,184],[240,174],[300,170],[360,172]],[[60,212],[120,176],[180,140],[240,110],[300,92],[360,98]]];
    const col=['#D88BCF','#A08BFF','#5B3F9E'];
    lines.forEach((l,k)=>{g+=`<polyline points="${l.map(p=>p.join(',')).join(' ')}" fill="none" stroke="${col[k]}" stroke-width="2.6" stroke-linejoin="round"/>`; l.forEach(p=>g+=`<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="${col[k]}"/>`);});
    g+=`<text x="366" y="102" text-anchor="end" font-family="JetBrains Mono,monospace" font-size="10" fill="#5E5575">DEGREE</text><text x="40" y="50" font-family="Instrument Serif,serif" font-style="italic" font-size="38" fill="#5B3F9E">0.66</text><text x="40" y="70" font-family="Outfit,sans-serif" font-size="12" fill="#5E5575">career opportunities vs overall rating</text>`;
  }
  if(kind==='dqn'){
    const px=250, py=70, L=150; const ang=[[-38,'#D88BCF','0'],[-14,'#A08BFF','−10'],[12,'#7C5CFF','10'],[34,'#5B3F9E','15']];
    g+=`<circle cx="${px}" cy="${py}" r="5" fill="#2A2140"/>`;
    ang.forEach(([a,c,lab])=>{const t=a*Math.PI/180, x=px+L*Math.sin(t), y=py+L*Math.cos(t); g+=`<line x1="${px}" y1="${py}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="${c}" stroke-width="2.2" opacity=".85"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="11" fill="${c}"/><text x="${x.toFixed(1)}" y="${(y+30).toFixed(1)}" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="10" fill="#5E5575">g=${lab}</text>`;});
    g+=`<text x="34" y="50" font-family="Instrument Serif,serif" font-style="italic" font-size="38" fill="#5B3F9E">4 gravities</text><text x="34" y="70" font-family="Outfit,sans-serif" font-size="12" fill="#5E5575">one DQN agent</text>`;
  }
  return `<svg viewBox="0 0 400 275" role="img" aria-label="Illustration for ${kind}">${defs}${bg}${g}</svg>`;
}

