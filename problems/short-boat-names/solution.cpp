#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m;
    string name, kept;
    cin >> n >> m >> name;

    int spare = n - m;
    for (char letter : name) {
        while (spare > 0 && !kept.empty() && kept.back() > letter) {
            kept.pop_back();
            spare--;
        }
        kept.push_back(letter);
    }

    cout << kept.substr(0, m) << '\n';
}
