"""혜택 링크 암호화 도구
사용법: python3 tools/encrypt.py <비밀번호>
tools/links.json 의 링크를 비밀번호로 암호화해 public/assets/benefits.enc.json 을 만듭니다."""
import json, os, sys, base64
from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC
from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
here = os.path.dirname(os.path.abspath(__file__))
pw = sys.argv[1]
links = json.load(open(os.path.join(here, 'links.json'), encoding='utf-8'))
salt, iv, it = os.urandom(16), os.urandom(12), 250000
key = PBKDF2HMAC(algorithm=hashes.SHA256(), length=32, salt=salt, iterations=it).derive(pw.encode())
data = AESGCM(key).encrypt(iv, json.dumps({'links': links}, ensure_ascii=False).encode(), None)
b = lambda x: base64.b64encode(x).decode()
out = os.path.join(here, '..', 'public', 'assets', 'benefits.enc.json')
json.dump({'salt': b(salt), 'iv': b(iv), 'iterations': it, 'data': b(data)}, open(out, 'w'))
print('written', os.path.normpath(out))
