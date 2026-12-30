#include <bits/stdc++.h>
using namespace std;

int main() {
    string keys;
    cin >> keys;
    list<char> text;
    auto cursor = text.end();
    for (char key : keys) {
        if (key == '<') {
            if (cursor != text.begin()) cursor--;
        } else if (key == '>') {
            if (cursor != text.end()) cursor++;
        } else if (key == '[') {
            cursor = text.begin();
        } else if (key == ']') {
            cursor = text.end();
        } else if (key == '-') {
            if (cursor != text.begin()) cursor = text.erase(prev(cursor));
        } else {
            text.insert(cursor, key);
        }
    }
    text.insert(cursor, '|');
    for (char letter : text) cout << letter;
    cout << '\n';
}
