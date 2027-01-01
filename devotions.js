// Family devotion topics for 2027. Each line: title | passage | question | question | question
const DEVOTIONS=[
["God owns everything; we are stewards",`Whose world is it?|Psalm 24:1-6|What is one thing you call "mine"? How does it change things to say it's God's?|What does a steward do that an owner doesn't?|What could we take better care of at home this week?
Everything comes from You|1 Chronicles 29:10-14|What does David thank God for?|Why is it easy to forget where good things come from?|Name one gift from God you usually don't notice.
Trusted with talents|Matthew 25:14-30|Why did the third servant hide what he was given?|What ability or opportunity has God trusted you with?|What is one way to use it this month?
Made to take care|Genesis 2:4-15|What job did God give the first man?|How can ordinary work be a way to worship?|Which chore could you do with a better heart?
We belong to God too|1 Corinthians 6:19-20|What does it mean to be "bought with a price"?|How does this change how we treat our bodies, our sleep and our screens?|What is one habit you'd like help with?
Faithful with little|Luke 16:10-13|Why does Jesus care about small things?|When was it hard to be honest about something small?|What small thing can you be faithful in this week?
When we lose something|Job 1:13-22|What did Job do after he lost so much?|Is it okay to be sad and still trust God?|Who do we know who needs comfort after a loss?`],
["Give from worship, not fear",`Cheerful givers|2 Corinthians 9:6-11|What makes giving feel cheerful? What makes it feel forced?|What does God promise to supply, and for what purpose?|What could we give together this month?
First, not leftovers|Proverbs 3:5-10|Why give God the first part instead of what's left?|Besides money, what "firsts" can we give Him?|Where do you find it hard to trust Him with all your heart?
Two small coins|Mark 12:41-44|Why did Jesus say she gave more than the others?|What does this teach us about comparing what people give?|What could you give that would really cost you something?
Giving in secret|Matthew 6:1-4|Why do we like to be noticed when we do good?|How does it feel when only God knows?|Plan one secret act of kindness for this week.
Joy when things are tight|2 Corinthians 8:1-9|How could the Macedonians be both poor and generous?|How did Jesus become poor for us?|How can we be generous when money is tight?
The boy who shared his lunch|John 6:1-14|How do you think the boy felt handing over his food?|What did Jesus do with something small?|What small thing do you have that could bless many people?
A costly gift|John 12:1-8|Why did Mary pour out something so expensive?|Why did it bother Judas?|What does love for Jesus look like in your week?`],
["Do not let debt become our master",`Who is the boss?|Proverbs 22:1-7|What does it mean that a borrower is servant to the lender?|Why is a good name worth more than riches?|What is something worth waiting and saving for?
The debt we always owe|Romans 13:8-10|What is the one thing we should always owe each other?|How does love keep us from hurting people?|Who needs extra love from you this week?
A jar of oil|2 Kings 4:1-7|What did the widow do with her problem?|How did her family and neighbors take part?|What worry can we bring to God together right now?
Keeping our word|Matthew 5:33-37|Why should a simple yes or no be enough?|Is there a promise you still need to keep?|How do we rebuild trust after breaking our word?
Wanting more|Luke 12:13-15|What is the difference between needing and wanting?|How do ads and social media make us want more?|What is something you're happy you didn't buy?
A debt we couldn't pay|Matthew 18:21-35|How big was the first servant's debt compared with the second?|Why is it hard to forgive when we've been forgiven so much?|Is there someone you need to forgive?
Free to serve|Galatians 5:13-15|What is freedom for, according to Paul?|How can our words "bite and devour" each other?|How can you serve someone in this family today?`],
["Enjoy blessings with contentment",`The secret of being content|Philippians 4:10-13|Where was Paul when he wrote this?|What had he learned, and how do you think he learned it?|When do you find it hardest to be content?
Enough|1 Timothy 6:6-10|What did we bring into the world? What can we take out?|Why is loving money dangerous, even if you don't have much?|What is "enough" for our family?
Enjoy it, don't cling to it|1 Timothy 6:17-19|What does God give us things for?|How can we enjoy something without putting our hope in it?|Name one good thing you enjoyed this week and thank God for it.
What about him?|John 21:20-22|Why did Peter ask about John?|Who do you compare yourself with?|What is Jesus asking you to do, no matter what others are doing?
Bread for today|Exodus 16:11-21|What happened when people kept extra manna?|Why did God give only enough for one day?|What do you need to trust God for today?
Celebrating God's gifts|Ecclesiastes 5:18-20|Is it okay to enjoy the results of hard work?|What is your favorite family memory so far this year?|How can our celebrations point to God?`],
["Plan diligently; surrender the outcome",`Learning from ants|Proverbs 6:6-11|What does the ant do without being told?|What do you tend to put off?|What is one thing you'll start today?
Count the cost|Luke 14:28-33|Why do people leave things unfinished?|What does following Jesus cost?|What big goal do you have, and what will it take?
If the Lord wills|James 4:13-17|What is wrong with the plan these people made?|How do we plan without boasting?|Say one of your plans out loud, starting with "If the Lord wills."
When plans change|Acts 16:6-10|How many times was Paul's plan stopped?|Could a closed door be good news?|Tell about a time a change of plans turned out well.
Our plans, His direction|Proverbs 16:1-9|What does it look like to commit your work to the Lord?|Which decision are you thinking about right now?|How can we pray for each other's decisions?
Settling in where God puts us|Jeremiah 29:4-14|What did God tell His people to do while they waited?|How can we do good in the place where we live now?|Which part of God's promise do you need today?
Not my will|Luke 22:39-46|What did Jesus ask His Father for?|How did He pray when the answer was hard?|What is hard for you to surrender?`],
["Save wisely; trust God, not wealth",`Saving for the hard years|Genesis 41:28-40|What did Joseph plan for during the good years?|Who gave him the wisdom?|What should we prepare for as a family?
Bigger barns|Luke 12:16-21|How many times does the man say "I" or "my"?|What did he forget?|What does being "rich toward God" look like?
Treasure that lasts|Matthew 6:19-24|What can't be stolen, broken or used up?|What does the way you spend time say about your treasure?|What is one treasure we can store up in heaven this week?
Birds and flowers|Matthew 6:25-34|What does Jesus point to when people worry?|What are you worried about?|What does it mean to seek God's kingdom first?
Wise people store up|Proverbs 21:20-26|What is the difference between the wise person and the foolish one?|How can we save and still be generous?|What is one thing we could waste less of?
What do we trust in?|Psalm 20:1-9|What were chariots and horses for?|What are the "chariots" people trust today?|When has God helped our family?
A house on the rock|Matthew 7:24-27|What was the same for both builders? What was different?|What storms does our family face?|Which words of Jesus will you put into practice?`],
["Choose unity over financial perfection",`Better together|Ecclesiastes 4:9-12|What can two people do that one can't?|Who has lifted you up when you fell?|How can we be a stronger cord this month?
Made for each other|Genesis 2:18-24|Why did God say it wasn't good to be alone?|What makes a marriage or a family strong?|What do you appreciate about the person beside you?
Quick to listen|James 1:19-20|Which is hardest for you: listening, slowing down your words, or staying calm?|What happens when we answer too fast?|Practice: let someone talk for one minute while you only listen.
Dressed in love and thanks|Colossians 3:12-17|Which of these "clothes" do you need most?|What holds them all together?|Tell each person one thing you're thankful for about them.
Making things right|Ephesians 4:25-32|What should we do with anger before the day ends?|Which words build up, and which tear down?|Is there anything we need to make right today?
Where you go, I will go|Ruth 1:8-18|Why did Ruth stay?|What does loyalty look like in our family?|How can we stand by someone who is having a hard time?
The humility of Christmas|Philippians 2:1-11|What did Jesus give up to come to us?|What does it look like to put others first at home?|How has God brought us closer together this year?`]
].flatMap(([p,t])=>t.split("\n").map(l=>{const [title,passage,...questions]=l.replace(/'/g,"’").replace(/"([^"]*)"/g,"“$1”").split("|");return{principle:p,title,passage,questions}}));
