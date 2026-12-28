#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<char> seen(1 << 20);
    vector<int> ending;
    for (int i = 0; i < n; i++) {
        int jar;
        cin >> jar;
        vector<int> next = {jar};
        for (int mix : ending) {
            if ((mix | jar) != next.back()) next.push_back(mix | jar);
        }
        ending = next;
        for (int mix : ending) seen[mix] = 1;
    }

    cout << count(seen.begin(), seen.end(), 1) << '\n';
}
