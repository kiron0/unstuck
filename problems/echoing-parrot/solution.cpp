#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    string heard;
    cin >> heard;
    int n = heard.size();

    vector<int> match(n);
    int k = 0;
    for (int i = 1; i < n; i++) {
        while (k > 0 && heard[i] != heard[k]) k = match[k - 1];
        if (heard[i] == heard[k]) k++;
        match[i] = k;
    }

    cout << n - k << '\n';
}
