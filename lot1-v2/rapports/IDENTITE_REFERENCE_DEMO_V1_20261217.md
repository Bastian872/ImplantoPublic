# Identite de reference ImplantoPilot DEMO V1

Date du constat : 17 decembre 2026.
Source des preuves : sortie du script Windows en lecture seule IMPLANTOPILOT_IDENTIFIER_SOURCE_REFERENCE.ps1 communiquee par l'utilisateur.

## Paquet Windows confirme
- Chemin : C:\Users\basti\Downloads\ImplantoPilot_Demo_Transportable_V1
- Paquet present : True
- Executable present : True
- SHA256 executable : 0AA38EEBA9916281DC22038E30A801196BDF4C3D93CBBC31E9EE49CBD7F91D6B
- Source : Application\resources\app\src\main.js
- SHA256 main.js : BF6BD9A64F1E7F2841512B772A452C38F52945607B193897696AD2EB5D4D7E20
- Git blob SHA1 main.js : b89a7341850494f670922f233035362a6529d2fb
- Identique au main.js publie sur GitHub : False
- Garde profil LOT1_NEUF_V2 : False
- Garde profil LIVRAISON_DEMO_V1 : True

## Conclusion et decisions
- DEMO V1 transportable reste la reference fonctionnelle observee : ouverture du tableau de bord confirmee par l'utilisateur sur le premier PC.
- La source main.js de DEMO V1 differe de la source GitHub publiee : ne pas les substituer automatiquement.
- Les empreintes identifient les fichiers, sans prouver la reproductibilite du build, la securite ni le fonctionnement sur un second PC.
- Ne modifier ni l'installation principale 0.1.1, ni V6, ni les coffres, ni Dashboard Excel V27.
- Donnees fictives uniquement. Ne publier aucun secret, coffre, mot de passe ou donnee patient.
- Etape restante : comparaison fonctionnelle securisee des sources de reference avant correctif consolide, puis validation du build correspondant.
