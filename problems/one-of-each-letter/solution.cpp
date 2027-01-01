#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string sign;
    cin >> sign;
    vector<int> left(26);
    vector<char> inside(26);
    for (char letter : sign) left[letter - 'a']++;

    string pile;
    for (char letter : sign) {
        left[letter - 'a']--;
        if (inside[letter - 'a']) continue;
        while (!pile.empty() && pile.back() > letter && left[pile.back() - 'a'] > 0) {
            inside[pile.back() - 'a'] = 0;
            pile.pop_back();
        }
        pile.push_back(letter);
        inside[letter - 'a'] = 1;
    }
    cout << pile << '\n';
}
