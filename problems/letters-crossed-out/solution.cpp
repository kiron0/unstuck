#include <bits/stdc++.h>
using namespace std;

int main() {
    string text, word;
    cin >> text >> word;
    int m = word.size();
    vector<vector<int>> places(26);
    for (int i = m - 1; i >= 0; i--) places[word[i] - 'a'].push_back(i);

    const int prime = 1'000'000'007;
    vector<int> ways(m + 1);
    ways[0] = 1;
    for (char letter : text) {
        for (int i : places[letter - 'a']) ways[i + 1] = (ways[i + 1] + ways[i]) % prime;
    }
    cout << ways[m] << '\n';
}
