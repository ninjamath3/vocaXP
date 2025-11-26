import requests
from larousse_api import larousse
import pandas as pd


import argostranslate.translate


def get_translations(word):
    api_root = "https://linguee-api.fly.dev/api/v2"
    resp = requests.get(f"{api_root}/translations", params={"query": word, "src": "en", "dst": "fr"})
    L_translation=[]
    for lemma in resp.json():
        for translation in lemma['translations']:
            if word==lemma["text"]:
                L_translation.append(translation['text'])
                
    return [L_translation[0]]

def get_definitions(L_words):
    for el in L_words : 
        definitions=larousse.get_definitions(el)
        results=[]
        for definition in definitions:
            if ":" in definition:
                definition=definition.split(":")[0]
            definition=definition.replace("\n","")
            definition=definition.replace("\r","")
            definition=definition.replace("Synonymes","")
            definition=definition.replace("Synonyme","")
            definition=definition.replace("Contraires","")
            definition=definition.replace("Contraire","")
            if definition[1]=="." or definition[2]=="." or definition[3]==".":
                results.append(definition[3:].replace("\n",""))
            else:
                results.append(definition)
    return results[0]

def get_IS(word):
    result = df_repart[df_repart['word'] == word]
    if result.empty:
        return 40
    else:
        repart=result.index[0] + 2
        IS=round(repart/10000,0)+1
        return IS

def get_trad_back(word):
    translatedText = argostranslate.translate.translate(word, "en", "fr")
    check=argostranslate.translate.translate(translatedText,"fr","en")
    if check==word:
        return translatedText
    else:
        return ""
    
    

def initialize_csv(csv_file, separator="*"):
    columns = ["id", "Englishword", "traduction", "definition", "IS"]

    df = pd.DataFrame(columns=columns)
    df.to_csv(csv_file, sep=separator, index=False)
    return df

def update_df(csv_file, L, separator="*"):
    """
    To update dynamically a csv file
    """
    df = pd.read_csv(csv_file, sep=separator)

    new_line = pd.DataFrame([L], columns=df.columns)
    
    new_line.to_csv(csv_file, mode='a', header=False, index=False, sep=separator)
    
    
csv_file_words="C:/Users/mathy/Documents/appli_web/words.csv"
csv_file_output="C:/Users/mathy/Documents/appli_web/external_files/bddVocaXP.csv"
csv_file_repartition="C:/Users/mathy/Documents/appli_web/unigram_freq.csv"

id_csv=0

df_words=pd.read_csv(csv_file_words)
df_repart=pd.read_csv(csv_file_repartition)
for index, row in df_words.iterrows():
    print(f"------->id: {id_csv}")
    print(f"--------------------------------------------{row['words']}-----------------------------------------------")
    
    if id_csv<196130:
        id_csv+=1
        continue        
    
    if row['words'][0].isupper():
        print("<!> Commence par une majuscule! \n")
        id_csv+=1
        continue

    if "-" in row['words']:
        pass
    else:
        if not row['words'].isalpha():
            print("<!> Contient un numéro! \n")
            id_csv+=1
            continue 
    
    try:
        traduction=get_translations(row['words'])
        print(f"traduction: {traduction[0]}")
    except:
        traduction=[get_trad_back(row['words'])]
        if traduction!=[""]:
            print(f"<~> traduction2 : {traduction[0]}")

        else:
            print("<!> N'a trouvé de traduction!\n")
            id_csv+=1
            continue 
    
    try:
        definition=get_definitions(traduction)
        print(f"definition: {definition}")
    except:
        print("<!> N'a pas été défini! \n")
        id_csv+=1
        continue 
    
    IS=get_IS(row['words'])
    print(f"IS: {IS}")
    
    update_df(csv_file_output, [id_csv,row['words'],traduction[0],definition,IS])
    print("<ok> Et un Englishword de plus! \n")

