#include <bits/stdc++.h>
using namespace std;

bool fits(const string& pattern, const string& name) {
    size_t sign = 0, letter = 0, star = string::npos, taken = 0;
    while (letter < name.size()) {
        if (sign < pattern.size() && pattern[sign] == '*') {
            star = sign++;
            taken = letter;
        } else if (sign < pattern.size() && (pattern[sign] == '?' || pattern[sign] == name[letter])) {
            sign++;
            letter++;
        } else if (star != string::npos) {
            sign = star + 1;
            letter = ++taken;
        } else {
            return false;
        }
    }
    while (sign < pattern.size() && pattern[sign] == '*') sign++;
    return sign == pattern.size();
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    string pattern, name;
    int n;
    cin >> pattern >> n;
    vector<int> places;
    for (int i = 1; i <= n; i++) {
        cin >> name;
        if (fits(pattern, name)) places.push_back(i);
    }
    cout << places.size() << '\n';
    for (int place : places) cout << place << ' ';
    cout << '\n';
}
