#include <bits/stdc++.h>
using namespace std;

int main() {
    string song;
    cin >> song;
    int n = song.size();

    vector<int> border(n + 1), times(n + 1, 1);
    for (int end = 2, length = 0; end <= n; end++) {
        while (length && song[length] != song[end - 1]) length = border[length];
        if (song[length] == song[end - 1]) length++;
        border[end] = length;
    }

    for (int length = n; length > 0; length--) times[border[length]] += times[length];

    int best = border[n];
    for (int length = best; length > 0; length = border[length]) {
        if ((long long)length * times[length] > (long long)best * times[best]) best = length;
    }

    if (best) cout << best << ' ' << times[best] << '\n';
    else cout << "0\n";
}
